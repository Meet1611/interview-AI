import os
import io
import json
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from groq import AsyncGroq
from datetime import datetime
from typing import Literal, List, Dict, Optional

load_dotenv()

# --- Best Practice: Load API Key at Startup ---
API_KEY = os.environ.get("GROQ_API_KEY")
if not API_KEY:
    raise RuntimeError("GROQ_API_KEY environment variable not set.")

# Initialize the asynchronous Groq client once
client = AsyncGroq(api_key=API_KEY)

app = FastAPI(
    title="Interview Questions API",
    description="Generate standard or MCQ interview questions with answers using GroqCloud API"
)

# --- CORS Middleware ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Pydantic Models ---
class InterviewRequest(BaseModel):
    job_title: str = Field(..., min_length=1, description="Job role (e.g., Data Scientist)")
    seniority_level: Literal["Entry-level", "Mid-level", "Senior", "Any"] = Field(..., description="Seniority level")
    question_type: Literal["technical", "behavioral", "situational", "mixed"] = Field(default="mixed", description="Subject of the questions")
    question_format: Literal["standard", "mcq"] = Field(default="standard", description="Format of the questions")
    question_level: Literal["easy", "medium", "hard"] = Field(default="medium", description="Difficulty level")
    num_questions: int = Field(default=5, ge=1, le=30, description="Number of questions (1-30)")
    answer_length: Literal["short", "medium", "detailed"] = Field(default="medium", description="Answer length for 'standard' format questions")
    model: Literal["llama3-8b-8192", "llama3-70b-8192", "meta-llama/llama-4-scout-17b-16e-instruct", "llama-3.3-70b-versatile", "openai/gpt-oss-120b", "moonshotai/kimi-k2-instruct", "deepseek-r1-distill-llama-70b"] = Field(default="llama3-8b-8192", description="Groq model")

# UPDATED: The Question model now supports the new, more detailed MCQ format.
class Question(BaseModel):
    question: str
    answer: Optional[str] = None                   # For standard Q&A
    options: Optional[Dict[str, str]] = None       # For MCQs: {"A": "...", "B": "..."}
    correct_option: Optional[str] = None           # For MCQs: "A", "B", "C", or "D"
    correct_answer: Optional[str] = None           # Explanation for MCQs

class InterviewResponse(BaseModel):
    metadata: Dict
    questions: List[Question]
    file_info: str

# --- Core Logic Function ---
async def generate_and_save_questions(request: InterviewRequest) -> (dict, str):
    """Generates interview questions using Groq and saves them to a file."""
    
    prompt = ""
    question_type_guidance = {
        "technical": "Focus on specific skills, tools, or concepts relevant to the role (e.g., coding, system design, algorithms).",
        "behavioral": "Assess soft skills, leadership, or teamwork (e.g., handling conflict, prioritizing tasks).",
        "situational": "Present hypothetical scenarios requiring problem-solving (e.g., handling a project delay).",
        "mixed": "Include a balanced mix of technical, behavioral, and situational questions."
    }

    if request.question_format == "mcq":
        # UPDATED: This prompt now requests the new, more detailed MCQ structure.
        prompt = f"""
        You are an expert hiring assistant. Your task is to create a JSON object containing a list of Multiple Choice Questions (MCQs) based on the following criteria:
        - Job Role: "{request.job_title}"
        - Seniority: "{request.seniority_level}"
        - Question Subject: "{request.question_type}" ({question_type_guidance[request.question_type]})
        - Difficulty: "{request.question_level}"
        - Number of Questions: {request.num_questions}

        Generate a single, valid JSON object with a root key "questions" which holds an array of question objects.
        Do NOT include any text or formatting outside of this JSON object.
        The options must be a dictionary with keys "A", "B", "C", and "D".

        The schema for each object in the array must be exactly as follows:
        {{
            "question": "The question text.",
            "options": {{
                "A": "Text for option A.",
                "B": "Text for option B.",
                "C": "Text for option C.",
                "D": "Text for option D."
            }},
            "correct_option": "The letter of the correct option (e.g., 'C').",
            "correct_answer": "A detailed explanation of why the chosen option is correct."
        }}
        """
    else: # This block handles the "standard" format
        answer_length_map = {"short": "50", "medium": "100", "detailed": "200"}
        max_words = answer_length_map[request.answer_length.lower()]
        prompt = f"""
        You are an expert hiring assistant. Your task is to create a JSON object containing a list of interview questions based on the following criteria:
        - Job Role: "{request.job_title}"
        - Seniority: "{request.seniority_level}"
        - Question Type: "{request.question_type}" ({question_type_guidance[request.question_type]})
        - Difficulty: "{request.question_level}"
        - Number of Questions: {request.num_questions}
        - Answer Length: Approximately {max_words} words per answer.

        Generate a single, valid JSON object with a root key "questions" which holds an array of question objects.
        Do NOT include any text or formatting outside of the JSON object.
        The schema for each object in the array must be: {{"question": "...", "answer": "..."}}
        """

    try:
        chat_completion = await client.chat.completions.create(
            messages=[{"role": "user", "content": prompt}],
            model=request.model,
            response_format={"type": "json_object"}, # Force JSON output
            temperature=0.5,
        )

        content = chat_completion.choices[0].message.content
        
        parsed_data = json.loads(content)
        questions_and_answers = parsed_data.get("questions", [])

        if not isinstance(questions_and_answers, list) or not questions_and_answers:
             raise ValueError("The language model returned an unexpected or empty data structure.")

    except json.JSONDecodeError:
        raise HTTPException(status_code=500, detail="Error: The model's output was not valid JSON.")
    except ValueError as e:
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An unexpected error occurred: {str(e)}")
    
    output = {
        "metadata": {
            **request.dict(),
            "generated_at": datetime.now().isoformat()
        },
        "questions": questions_and_answers
    }

    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = f"output/interview_{request.question_format}_{timestamp}.json"
    os.makedirs(os.path.dirname(filename), exist_ok=True)
    with open(filename, "w") as f:
        json.dump(output, f, indent=2)

    return output, f"Saved to {filename}"

@app.post("/generate_questions", response_model=InterviewResponse)
async def generate_questions_endpoint(request: InterviewRequest):
    """
    Endpoint to generate interview questions.
    Use the 'question_format' parameter to choose between 'standard' and 'mcq'.
    """
    output, file_info = await generate_and_save_questions(request)
    output["file_info"] = file_info
    return output


# --- Document Text Extraction ---
def get_text_from_pdf(file_stream: io.BytesIO) -> str:
    import PyPDF2
    text = ""
    try:
        pdf_reader = PyPDF2.PdfReader(file_stream)
        for page in pdf_reader.pages:
            text += page.extract_text() or ""
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error reading PDF: {e}")
    return text

def get_text_from_docx(file_stream: io.BytesIO) -> str:
    import docx
    text = ""
    try:
        doc = docx.Document(file_stream)
        for para in doc.paragraphs:
            text += para.text + "\n"
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error reading DOCX: {e}")
    return text

def get_text_from_txt(file_stream: io.BytesIO) -> str:
    try:
        content_bytes = file_stream.read()
        return content_bytes.decode('utf-8')
    except UnicodeDecodeError:
        file_stream.seek(0)
        content_bytes = file_stream.read()
        return content_bytes.decode('latin-1')
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error reading TXT: {e}")


@app.post("/generate-questions-from-document")
async def create_questions_from_document(
    file: UploadFile = File(..., description="Document to analyze (PDF, DOCX, or TXT)."),
    job_title: str = Form(...),
    seniority_level: Literal["Entry-level", "Mid-level", "Senior", "Any"] = Form(...),
    document_type: str = Form(...),
    question_type: Literal["technical", "behavioral", "situational", "mixed"] = Form(default="mixed"),
    question_level: Literal["easy", "medium", "hard"] = Form(default="medium"),
    num_questions: int = Form(default=5),
    answer_length: Literal["short", "medium", "detailed"] = Form(default="medium"),
    model: Literal[
        "llama3-8b-8192",
        "llama3-70b-8192",
        "meta-llama/llama-4-scout-17b-16e-instruct",
        "llama-3.3-70b-versatile",
        "openai/gpt-oss-120b",
        "moonshotai/kimi-k2-instruct",
        "deepseek-r1-distill-llama-70b"
    ] = Form(default="llama3-8b-8192")
):
    """Receives a document and parameters, extracts text, and generates tailored interview questions."""
    contents = await file.read()
    file_stream = io.BytesIO(contents)
    filename = file.filename or ""

    if filename.endswith('.pdf'):
        document_text = get_text_from_pdf(file_stream)
    elif filename.endswith('.docx'):
        document_text = get_text_from_docx(file_stream)
    elif filename.endswith('.txt'):
        document_text = get_text_from_txt(file_stream)
    else:
        raise HTTPException(status_code=400, detail="Unsupported file type. Use .pdf, .docx, or .txt.")

    if not document_text:
        raise HTTPException(status_code=400, detail="Could not extract text from the document.")

    answer_length_map = {"short": "50", "medium": "100", "detailed": "200"}
    max_words = answer_length_map.get(answer_length, "100")

    question_type_guidance = {
        "technical": "Focus on specific skills, tools, or concepts relevant to the role.",
        "behavioral": "Assess soft skills, leadership, or teamwork.",
        "situational": "Present hypothetical scenarios requiring problem-solving.",
        "mixed": "Include a balanced mix of technical, behavioral, and situational questions."
    }

    prompt = f"""
    You are an expert hiring assistant. Create a JSON object with interview questions
    based on BOTH the criteria AND the document content.

    **Criteria:**
    - Job Role: "{job_title}"
    - Seniority Level: "{seniority_level}"
    - Question Type: "{question_type}" ({question_type_guidance.get(question_type, '')})
    - Difficulty: "{question_level}"
    - Number of Questions: {num_questions}
    - Answer Length: ~{max_words} words per answer.

    **Document Content ({document_type}):**
    ---
    {document_text}
    ---

    Return a single valid JSON object: {{"questions": [{{"question": "...", "answer": "..."}}]}}
    """

    try:
        chat_completion = await client.chat.completions.create(
            messages=[{"role": "user", "content": prompt}],
            model=model,
            response_format={"type": "json_object"},
            temperature=0.5,
        )
        content = chat_completion.choices[0].message.content
        parsed_data = json.loads(content)
        questions_and_answers = parsed_data.get("questions", [])

        if not isinstance(questions_and_answers, list) or not questions_and_answers:
            raise ValueError("The AI model returned an unexpected or empty data structure.")
    except json.JSONDecodeError:
        raise HTTPException(status_code=500, detail="The AI model's output was not valid JSON.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An unexpected error occurred: {str(e)}")

    output = {
        "metadata": {
            "job_title": job_title, "seniority_level": seniority_level,
            "document_type": document_type, "question_type": question_type,
            "question_level": question_level, "num_questions": num_questions,
            "answer_length": answer_length, "model": model,
            "generated_at": datetime.now().isoformat()
        },
        "questions": questions_and_answers
    }

    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    filepath = f"output/interview_document_{timestamp}.json"
    os.makedirs(os.path.dirname(filepath), exist_ok=True)
    with open(filepath, "w") as f:
        json.dump(output, f, indent=2)

    output["file_info"] = f"Saved to {filepath}"
    return output


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

# -------------------------------------------------------------------------------------------------------------------------------------------

# import os
# import io
# import json
# from datetime import datetime
# from typing import Literal, List, Dict

# import PyPDF2
# import docx
# import uvicorn
# from dotenv import load_dotenv
# from fastapi import FastAPI, UploadFile, File, Form, HTTPException
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel, Field
# from groq import AsyncGroq

# # --- Configuration ---
# load_dotenv()

# API_KEY = os.environ.get("GROQ_API_KEY")
# if not API_KEY:
#     raise RuntimeError("GROQ_API_KEY environment variable not set.")

# client = AsyncGroq(api_key=API_KEY)

# app = FastAPI(
#     title="Intelligent Interview Question Generator API",
#     description="Generate tailored interview questions from a document with fine-grained control.",
# )

# # Add CORS middleware
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )


# # --- Pydantic Models for Structured Data ---

# # This model correctly defines the expected data structure and validation rules.
# class InterviewRequest(BaseModel):
#     job_title: str = Field(..., min_length=1, description="Job role (e.g., Data Scientist)")
#     seniority_level: Literal["Entry-level", "Mid-level", "Senior", "Any"] = Field(..., description="Seniority level")
#     document_type: str = Field(..., description="Type of document (e.g., 'Resume', 'Job Description').")
#     question_type: Literal["technical", "behavioral", "situational", "mixed"] = Field(default="mixed", description="Type of questions")
#     question_level: Literal["easy", "medium", "hard"] = Field(default="medium", description="Difficulty level")
#     num_questions: int = Field(default=5, ge=1, le=30, description="Number of questions (1-30)")
#     answer_length: Literal["short", "medium", "detailed"] = Field(default="medium", description="Answer length")
#     model: Literal[
#         "llama3-8b-8192", 
#         "llama3-70b-8192", 
#         "meta-llama/llama-4-scout-17b-16e-instruct", 
#         "llama-3.3-70b-versatile", 
#         "openai/gpt-oss-120b", 
#         "moonshotai/kimi-k2-instruct", 
#         "deepseek-r1-distill-llama-70b"
#     ] = Field(default="llama3-8b-8192", description="Groq model")


# class Question(BaseModel):
#     question: str
#     answer: str

# class InterviewResponse(BaseModel):
#     metadata: Dict
#     questions: List[Question]
#     file_info: str = Field(..., description="Path to the saved JSON file.")


# # --- Document Text Extraction Functions (Unchanged) ---
# def get_text_from_pdf(file_stream: io.BytesIO) -> str:
#     text = ""
#     try:
#         pdf_reader = PyPDF2.PdfReader(file_stream)
#         for page in pdf_reader.pages:
#             text += page.extract_text() or ""
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Error reading PDF: {e}")
#     return text

# def get_text_from_docx(file_stream: io.BytesIO) -> str:
#     text = ""
#     try:
#         doc = docx.Document(file_stream)
#         for para in doc.paragraphs:
#             text += para.text + "\n"
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Error reading DOCX: {e}")
#     return text

# def get_text_from_txt(file_stream: io.BytesIO) -> str:
#     try:
#         content_bytes = file_stream.read()
#         return content_bytes.decode('utf-8')
#     except UnicodeDecodeError:
#         # Fallback to another encoding if utf-8 fails
#         file_stream.seek(0)
#         content_bytes = file_stream.read()
#         return content_bytes.decode('latin-1')
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Error reading TXT: {e}")


# # --- Core Question Generation Function (Refactored to accept the Pydantic model) ---
# async def generate_questions_from_document(
#     document_text: str,
#     request: InterviewRequest
# ) -> (dict, str):
#     """Generates and saves interview questions based on a document and structured parameters."""
#     answer_length_map = {"short": "50", "medium": "100", "detailed": "200"}
#     max_words = answer_length_map.get(request.answer_length, "100")

#     prompt = f"""
#     You are an expert hiring assistant. Your task is to create a JSON object containing a list of interview questions.
#     The questions must be based on BOTH the following criteria AND the provided document content.

#     **Criteria:**
#     - Job Role being hired for: "{request.job_title}"
#     - Seniority Level: "{request.seniority_level}"
#     - Question Type: "{request.question_type}"
#     - Difficulty: "{request.question_level}"
#     - Number of Questions: {request.num_questions}
#     - Answer Length: Approximately {max_words} words per answer.

#     **Document Content (this is a {request.document_type}):**
#     ---
#     {document_text}
#     ---

#     **Instructions:**
#     1.  Analyze the Document Content to understand the candidate's skills or job requirements.
#     2.  Generate questions that are highly relevant to the provided text and criteria.
#     3.  Your entire response must be a single, valid JSON object with a root key "questions" holding an array of question objects.
#     4.  The schema for each object in the array must be exactly: {{"question": "...", "answer": "..."}}
#     """

#     try:
#         chat_completion = await client.chat.completions.create(
#             messages=[{"role": "user", "content": prompt}],
#             model=request.model,
#             response_format={"type": "json_object"},
#             temperature=0.5,
#         )
#         content = chat_completion.choices[0].message.content
#         parsed_data = json.loads(content)
#         questions_and_answers = parsed_data.get("questions", [])
        
#         if not isinstance(questions_and_answers, list) or not questions_and_answers:
#              raise ValueError("The AI model returned an unexpected or empty data structure.")

#     except json.JSONDecodeError:
#         raise HTTPException(status_code=500, detail="Error: The AI model's output was not valid JSON.")
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"An unexpected error occurred: {str(e)}")

#     output = {
#         "metadata": {
#             **request.dict(),
#             "generated_at": datetime.now().isoformat()
#         },
#         "questions": questions_and_answers
#     }

#     timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
#     filename = f"output/interview_{timestamp}.json"
#     os.makedirs(os.path.dirname(filename), exist_ok=True)
#     with open(filename, "w") as f:
#         json.dump(output, f, indent=2)

#     return output, f"Saved to {filename}"


# # --- FastAPI Endpoint ---
# @app.post("/generate-questions-from-document", response_model=InterviewResponse)
# async def create_questions_from_document(
#     # File upload parameter is required
#     file: UploadFile = File(..., description="Document to analyze (PDF, DOCX, or TXT)."),

#     # All other parameters are taken from the Form and match the InterviewRequest model
#     job_title: str = Form(..., description="Job role (e.g., Data Scientist)"),
#     seniority_level: Literal["Entry-level", "Mid-level", "Senior", "Any"] = Form(..., description="Seniority level"),
#     document_type: str = Form(..., description="Type of document (e.g., 'Resume', 'Job Description')."),
#     question_type: Literal["technical", "behavioral", "situational", "mixed"] = Form(default="mixed", description="Type of questions"),
#     question_level: Literal["easy", "medium", "hard"] = Form(default="medium", description="Difficulty level"),
#     num_questions: int = Form(default=5, description="Number of questions (1-30)"),
#     answer_length: Literal["short", "medium", "detailed"] = Form(default="medium", description="Answer length"),
    
#     # --- THIS IS THE FIX ---
#     # The 'model' parameter must be defined with Form(), not Field().
#     # Field() is for Pydantic models, Form() is for endpoint parameters from form data.
#     model: Literal[
#         "llama3-8b-8192", 
#         "llama3-70b-8192", 
#         "meta-llama/llama-4-scout-17b-16e-instruct", 
#         "llama-3.3-70b-versatile", 
#         "openai/gpt-oss-120b", 
#         "moonshotai/kimi-k2-instruct", 
#         "deepseek-r1-distill-llama-70b"
#     ] = Form(default="llama3-8b-8192", description="Groq model")
# ):
#     """
#     Receives a document and parameters, extracts text, and generates tailored interview questions.
#     """
#     # 1. Create an InterviewRequest instance from the form data for validation and easy access
#     try:
#         request_data = InterviewRequest(
#             job_title=job_title,
#             seniority_level=seniority_level,
#             document_type=document_type,
#             question_type=question_type,
#             question_level=question_level,
#             num_questions=num_questions,
#             answer_length=answer_length,
#             model=model
#         )
#     except Exception as e:
#         # Pydantic will raise a validation error if the data is bad
#         raise HTTPException(status_code=422, detail=str(e))
        
#     # 2. Read and extract text from the uploaded file
#     contents = await file.read()
#     file_stream = io.BytesIO(contents)
#     filename = file.filename or ""

#     if filename.endswith('.pdf'):
#         document_text = get_text_from_pdf(file_stream)
#     elif filename.endswith('.docx'):
#         document_text = get_text_from_docx(file_stream)
#     elif filename.endswith('.txt'):
#         document_text = get_text_from_txt(file_stream)
#     else:
#         raise HTTPException(status_code=400, detail="Unsupported file type. Use .pdf, .docx, or .txt.")

#     if not document_text:
#         raise HTTPException(status_code=400, detail="Could not extract text from the document.")

#     # 3. Call the core logic function with the document text and the structured request object
#     output, file_info = await generate_questions_from_document(
#         document_text=document_text,
#         request=request_data
#     )
    
#     output["file_info"] = file_info
#     return output


# @app.get("/")
# def read_root():
#     return {"message": "Welcome to the Intelligent Interview Question Generator API!"}


# if __name__ == "__main__":
#     uvicorn.run(app, host="0.0.0.0", port=8000)

### ---------------------------------------------------------------------------

# import os
# import io
# import json
# from datetime import datetime
# from typing import Literal, List, Dict, Optional

# import PyPDF2
# import docx
# import uvicorn
# from dotenv import load_dotenv
# from fastapi import FastAPI, UploadFile, File, Form, HTTPException
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel, Field
# from groq import AsyncGroq

# # -----------------------
# #   CONFIG
# # -----------------------
# load_dotenv()
# API_KEY = os.environ.get("GROQ_API_KEY")
# if not API_KEY:
#     raise RuntimeError("GROQ_API_KEY is missing")

# client = AsyncGroq(api_key=API_KEY)

# app = FastAPI(title="Interview Question Generator API")

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],   # allow all origins (or add your frontend)
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # -----------------------
# #   SHARED MODELS
# # -----------------------
# class QuestionMCQ(BaseModel):
#     question: str
#     options: Dict[str, str]
#     correct_option: str
#     correct_answer: str

# class QuestionStandard(BaseModel):
#     question: str
#     answer: str

# class InterviewRequest(BaseModel):
#     job_title: str
#     seniority_level: Literal["Entry-level", "Mid-level", "Senior", "Any"]
#     question_type: Literal["technical", "behavioral", "situational", "mixed"] = "mixed"
#     question_format: Literal["standard", "mcq"] = "standard"
#     question_level: Literal["easy", "medium", "hard"] = "medium"
#     answer_length: Literal["short", "medium", "detailed"] = "medium"
#     num_questions: int = 5
#     model: Literal[
#         "llama3-8b-8192",
#         "llama3-70b-8192",
#         "meta-llama/llama-4-scout-17b-16e-instruct",
#         "llama-3.3-70b-versatile",
#         "openai/gpt-oss-120b",
#         "moonshotai/kimi-k2-instruct",
#         "deepseek-r1-distill-llama-70b"
#     ] = "llama3-8b-8192"

# class InterviewDocumentRequest(InterviewRequest):
#     document_type: str


# # -----------------------
# #   TEXT EXTRACTION
# # -----------------------
# def extract_text(file: UploadFile, content: bytes) -> str:
#     stream = io.BytesIO(content)
    
#     if file.filename.endswith(".pdf"):
#         reader = PyPDF2.PdfReader(stream)
#         return "".join(page.extract_text() or "" for page in reader.pages)

#     if file.filename.endswith(".docx"):
#         doc = docx.Document(stream)
#         return "\n".join(p.text for p in doc.paragraphs)

#     if file.filename.endswith(".txt"):
#         return content.decode("utf-8", errors="ignore")

#     raise HTTPException(400, "File must be .pdf, .docx, .txt")


# # -----------------------
# #   NORMAL QUESTION GENERATOR
# # -----------------------
# @app.post("/generate_questions")
# async def generate_questions(request: InterviewRequest):

#     # Prepare prompt
#     if request.question_format == "mcq":
#         prompt = f"""
#         Generate {request.num_questions} MCQs for job role {request.job_title}
#         in JSON format with keys: question, options(A,B,C,D), correct_option, correct_answer.
#         """
#     else:
#         words = {"short": 50, "medium": 100, "detailed": 200}[request.answer_length]
#         prompt = f"""
#         Generate {request.num_questions} interview questions with answers
#         (~{words} words each) for job role {request.job_title}.
#         JSON format: {{ "questions": [{{"question": "...","answer":"..." }}] }}
#         """

#     # Call Groq
#     resp = await client.chat.completions.create(
#         model=request.model,
#         messages=[{"role": "user", "content": prompt}],
#         response_format={"type": "json_object"}
#     )

#     data = json.loads(resp.choices[0].message.content)

#     # Save file
#     timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
#     path = f"output/output_normal_{timestamp}.json"
#     os.makedirs("output", exist_ok=True)
#     json.dump(data, open(path, "w"), indent=2)

#     questions = data.get("questions") or data.get("mcqs") or data

#     return {
#         "metadata": request.dict(),
#         "questions": questions,
#         "file_info": path
#     }



# # -----------------------
# #   DOCUMENT-BASED GENERATION
# # -----------------------
# @app.post("/generate-questions-from-document")
# async def generate_from_doc(
#     file: UploadFile = File(...),

#     job_title: str = Form(...),
#     seniority_level: Literal["Entry-level", "Mid-level", "Senior", "Any"] = Form(...),
#     document_type: str = Form(...),
#     question_type: Literal["technical", "behavioral", "situational", "mixed"] = Form("mixed"),
#     question_level: Literal["easy", "medium", "hard"] = Form("medium"),
#     num_questions: int = Form(5),
#     answer_length: Literal["short", "medium", "detailed"] = Form("medium"),
#     model: Literal[
#         "llama3-8b-8192",
#         "llama3-70b-8192",
#         "meta-llama/llama-4-scout-17b-16e-instruct",
#         "llama-3.3-70b-versatile",
#         "openai/gpt-oss-120b",
#         "moonshotai/kimi-k2-instruct",
#         "deepseek-r1-distill-llama-70b"
#     ] = Form("llama3-8b-8192")
# ):

#     request = InterviewDocumentRequest(
#         job_title=job_title,
#         seniority_level=seniority_level,
#         question_type=question_type,
#         question_level=question_level,
#         num_questions=num_questions,
#         answer_length=answer_length,
#         model=model,
#         document_type=document_type,
#     )

#     content = await file.read()
#     doc_text = extract_text(file, content)

#     words = {"short": 50, "medium": 100, "detailed": 200}[answer_length]

#     prompt = f"""
#     Extract relevant knowledge from this {document_type} and generate
#     {num_questions} interview questions + answers based on it.
#     (~{words} words per answer)

#     Document:
#     ----------
#     {doc_text}
#     ----------
#     JSON format only:
#     {{ "questions": [{{ "question": "...", "answer": "..." }}] }}
#     """

#     resp = await client.chat.completions.create(
#         model=model,
#         messages=[{"role": "user", "content": prompt}],
#         response_format={"type": "json_object"}
#     )

#     data = json.loads(resp.choices[0].message.content)

#     timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
#     path = f"output/output_document_{timestamp}.json"
#     os.makedirs("output", exist_ok=True)
#     json.dump(data, open(path, "w"), indent=2)

#     questions = data.get("questions") or data.get("mcqs") or data

#     return {
#         "metadata": request.dict(),
#         "questions": questions,
#         "file_info": path
#     }



# # -----------------------
# #   ROOT
# # -----------------------
# @app.get("/")
# def root():
#     return {"message": "Merged API running successfully!"}


# # -----------------------
# #   RUN
# # -----------------------
# if __name__ == "__main__":
#     uvicorn.run(app, host="0.0.0.0", port=8000)
