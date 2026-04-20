// import React, { useRef } from 'react';

// const TiltCard = () => {
//     const cardRef = useRef(null);
//     const shineRef = useRef(null);

//     const handleMouseMove = (e) => {
//         const card = cardRef.current;
//         const shine = shineRef.current;
//         const rect = card.getBoundingClientRect();

//         const x = e.clientX - rect.left;
//         const y = e.clientY - rect.top;

//         const centerX = rect.width / 2;
//         const centerY = rect.height / 2;

//         // Tilt angles
//         const rotateX = ((y - centerY) / centerY) * 15;
//         const rotateY = ((x - centerX) / centerX) * -15;

//         card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

//         // Shine position
//         const percentX = (x / rect.width) * 100;
//         const percentY = (y / rect.height) * 100;
//         shine.style.background = `radial-gradient(circle at ${percentX}% ${percentY}%, rgba(173, 216, 230, 0.15), transparent 80%)`;

//     };

//     const handleMouseLeave = () => {
//         const card = cardRef.current;
//         const shine = shineRef.current;

//         card.style.transform = 'rotateX(0deg) rotateY(0deg)';
//         shine.style.background = 'none';
//     };

//     return (
//         <div className="w-full h-screen bg-gray-100 flex items-center justify-center">
//             <div
//                 ref={cardRef}
//                 onMouseMove={handleMouseMove}
//                 onMouseLeave={handleMouseLeave}
//                 className="relative w-80 h-52 bg-black rounded-xl shadow-xl transition-transform duration-200 ease-linear overflow-hidden"
//                 style={{ transformStyle: 'preserve-3d' }}
//             >
//                 {/* Shine Layer */}
//                 <div
//                     ref={shineRef}
//                     className="absolute inset-0 z-10 pointer-events-none rounded-xl"
//                 />

//                 {/* Content */}
//                 <div className="relative z-20 p-6">
//                     <h2 className="text-xl font-bold text-gray-800">3D Tilt + Shine</h2>
//                     <p className="mt-2 text-gray-600">Now with reflection magic 🌟</p>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default TiltCard;


import React, { useRef } from 'react';
import Doc_image from '../assets/doc_img.png'

const InteractiveCard = () => {
    const cardRef = useRef(null);
    const shineRef = useRef(null);

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        const shine = shineRef.current;
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // 3D rotation
        const rotateX = ((y - centerY) / centerY) * 10;
        const rotateY = ((x - centerX) / centerX) * -10;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        // Shine effect
        const percentX = (x / rect.width) * 100;
        const percentY = (y / rect.height) * 100;

        shine.style.background = `radial-gradient(circle at ${percentX}% ${percentY}%, rgba(255,255,255,0.3), transparent 80%)`;
    };

    const handleMouseLeave = () => {
        const card = cardRef.current;
        const shine = shineRef.current;

        card.style.transform = `rotateX(0deg) rotateY(0deg)`;
        shine.style.background = 'none';
    };

    return (
        <div
            className="group max-w-[400px] rounded-xl p-[2px] cursor-pointer"
            onClick={() =>
                window.open('https://www.programiz.com/c-programming/online-compiler/', '_blank')
            }
        >
            <div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative flex flex-col gap-3 items-center bg-[#fefefe] rounded-xl p-7 border border-gray-400 transition-transform duration-200 ease-linear
          group-hover:scale-105 
          group-hover:border-blue-500 
          group-hover:shadow-[0_0_12px_4px_rgba(29,146,237,0.4)] 
          overflow-hidden"
                style={{ transformStyle: 'preserve-3d' }}
            >
                {/* Shine effect layer */}
                <div
                    ref={shineRef}
                    className="absolute inset-0 z-10 pointer-events-none rounded-xl"
                />

                {/* Content */}
                <img src={Doc_image} alt="doc" className="h-20 z-20" />

                <h1 className="text-[#1e293b] mt-6 text-2xl font-bold z-20">From Document</h1>

                <p className="text-[#64748b] text-sm mt-2 text-center z-20">
                    Upload your job description, resume, or any document and we'll generate
                    relevant interview questions based on the content.
                </p>
            </div>
        </div>
    );
};

export default InteractiveCard;
