// import React, { useState } from 'react';
// import { User, Mail, Calendar, Settings, Edit3, MapPin, Link, Shield, Plus, Phone, Briefcase, GraduationCap } from 'lucide-react';
// import { FaFacebook, FaInstagram, FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';
// import ModalInput from './../components/InputModel';   // adjust path as needed
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faLinkedin, faXTwitter, faGithub } from '@fortawesome/free-brands-svg-icons';
// import { faLanguage } from '@fortawesome/free-solid-svg-icons';

// const ProfilePage = () => {
//     const [isEditing, setIsEditing] = useState(false);
//     const [isSpecialtyModalOpen, setIsSpecialtyModalOpen] = useState(false);
//     const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
//     const [newSpecialty, setNewSpecialty] = useState('');
//     const [newLanguage, setNewLanguage] = useState('');
//     const [profileData, setProfileData] = useState({
//         username: 'john_doe',
//         email: 'john.doe@email.com',
//         picture: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
//         fullName: '',
//         bio: '',
//         location: '',
//         website: '',
//         phone: '',
//         company: '',
//         jobTitle: '',
//         education: '',
//         experience: '',
//         skills: '',
//         languages: [],
//         socialLinks: {
//             linkedin: '',
//             twitter: '',
//             github: ''
//         },
//         specialties: [],
//     });

//     const handleInputChange = (field, value) => {
//         setProfileData(prev => ({ ...prev, [field]: value }));
//     };

//     const handleSocialLinkChange = (platform, value) => {
//         setProfileData(prev => ({
//             ...prev,
//             socialLinks: { ...prev.socialLinks, [platform]: value }
//         }));
//     };

//     const handleAddSpecialty = () => {
//         if (newSpecialty.trim()) {
//             setProfileData(prev => ({
//                 ...prev,
//                 specialties: [...prev.specialties, newSpecialty.trim()]
//             }));
//             setNewSpecialty('');
//             setIsSpecialtyModalOpen(false);
//         }
//     };

//     const handleAddLanguage = () => {
//         if (newLanguage.trim()) {
//             setProfileData(prev => ({
//                 ...prev,
//                 languages: [...prev.languages, newLanguage.trim()]
//             }));
//             setNewLanguage('');
//             setIsLanguageModalOpen(false);
//         }
//     };

//     const removeSpecialty = (index) => {
//         setProfileData(prev => ({
//             ...prev,
//             specialties: prev.specialties.filter((_, i) => i !== index)
//         }));
//     };

//     const removeLanguage = (index) => {
//         setProfileData(prev => ({
//             ...prev,
//             languages: prev.languages.filter((_, i) => i !== index)
//         }));
//     };

//     const handleSave = () => {
//         setIsEditing(false);
//         // Add API call or other save logic here
//     };

//     const handleCancel = () => {
//         setIsEditing(false);
//         // Reset profileData to original state if needed
//     };

//     return (
//         <div className="min-h-screen bg-[#f7fafc] text-gray-800">
//             {/* Header */}
//             <div className="bg-gradient-to-r bg-[#f7fafc] px-6 py-8">
//                 <div className="max-w-4xl mx-auto">
//                     <div className="flex items-start justify-between">
//                         <div className="flex items-center space-x-6">
//                             <div className="relative">
//                                 <img
//                                     src={profileData.picture}
//                                     alt="Profile"
//                                     className="w-24 h-24 rounded-full border-4 border-gray-300 shadow-lg"
//                                 />
//                                 {profileData.verified && (
//                                     <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-1">
//                                         <Shield className="w-4 h-4 text-white" />
//                                     </div>
//                                 )}
//                             </div>
//                             <div className="space-y-2">
//                                 <div className="flex items-center space-x-3">
//                                     <h1 className="text-3xl font-bold">
//                                         {profileData.fullName || profileData.username}
//                                     </h1>
//                                 </div>
//                                 <p className="text-gray-600 text-lg">@{profileData.username}</p>
//                                 {profileData.jobTitle && profileData.company && (
//                                     <p className="text-gray-600 text-sm">{profileData.jobTitle} at {profileData.company}</p>
//                                 )}
//                                 <div className="flex items-center space-x-4 text-sm text-gray-600">
//                                     {profileData.location && (
//                                         <div className="flex items-center space-x-1">
//                                             <MapPin className="w-4 h-4" />
//                                             <span>{profileData.location}</span>
//                                         </div>
//                                     )}
//                                     <div className="flex items-center space-x-1">
//                                         <Calendar className="w-4 h-4" />
//                                         <span>Joined {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                         <button
//                             onClick={() => setIsEditing(!isEditing)}
//                             className="flex items-center space-x-2 bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg"
//                         >
//                             {isEditing ? <Settings className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
//                             <span>{isEditing ? 'Save' : 'Edit'}</span>
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             {/* Main Section */}
//             <div className="max-w-4xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
//                 {/* Left Panel */}
//                 <div className="space-y-6 lg:col-span-1">
//                     {/* Contact Info */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4">📩 Contact Info</h3>
//                         <div className="space-y-3">
//                             <div className="flex items-center space-x-3">
//                                 <Mail className="w-4 h-4 text-gray-500" />
//                                 {isEditing ? (
//                                     <input
//                                         type="email"
//                                         value={profileData.email}
//                                         onChange={(e) => handleInputChange('email', e.target.value)}
//                                         className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
//                                     />
//                                 ) : (
//                                     <span className="text-sm text-gray-600">{profileData.email}</span>
//                                 )}
//                             </div>
//                             <div className="flex items-center space-x-3">
//                                 <Phone className="w-4 h-4 text-gray-500" />
//                                 {isEditing ? (
//                                     <input
//                                         type="tel"
//                                         value={profileData.phone}
//                                         onChange={(e) => handleInputChange('phone', e.target.value)}
//                                         className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
//                                         placeholder="Phone number"
//                                     />
//                                 ) : (
//                                     <span className="text-sm text-gray-600">{profileData.phone || 'Phone not provided'}</span>
//                                 )}
//                             </div>
//                             <div className="flex items-center space-x-3">
//                                 <Link className="w-4 h-4 text-gray-500" />
//                                 {isEditing ? (
//                                     <input
//                                         type="url"
//                                         value={profileData.website}
//                                         onChange={(e) => handleInputChange('website', e.target.value)}
//                                         className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
//                                         placeholder="https://your-website.com"
//                                     />
//                                 ) : (
//                                     profileData.website ? (
//                                         <a href={profileData.website} className="text-sm text-blue-500 hover:underline">
//                                             {profileData.website}
//                                         </a>
//                                     ) : (
//                                         <span className="text-sm text-gray-500">Website not provided</span>
//                                     )
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     {/* Social Links */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4">🔗 Social Links</h3>
//                         <div className="space-y-3">
//                             <div className="flex items-center space-x-3">
//                                 <FontAwesomeIcon icon={faLinkedin} size="lg" className='mr-3' />
//                                 {isEditing ? (
//                                     <input
//                                         type="url"
//                                         value={profileData.socialLinks.linkedin}
//                                         onChange={(e) => handleSocialLinkChange('linkedin', e.target.value)}
//                                         className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
//                                         placeholder="LinkedIn profile"
//                                     />
//                                 ) : (
//                                     <span className="text-sm text-gray-600">{profileData.socialLinks.linkedin || 'LinkedIn not provided'}</span>
//                                 )}
//                             </div>
//                             <div className="flex items-center space-x-3">
//                                 <FontAwesomeIcon icon={faXTwitter} size="lg" className='mr-3' />
//                                 {isEditing ? (
//                                     <input
//                                         type="url"
//                                         value={profileData.socialLinks.twitter}
//                                         onChange={(e) => handleSocialLinkChange('twitter', e.target.value)}
//                                         className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
//                                         placeholder="Twitter profile"
//                                     />
//                                 ) : (
//                                     <span className="text-sm text-gray-600">{profileData.socialLinks.twitter || 'Twitter not provided'}</span>
//                                 )}
//                             </div>
//                             <div className="flex items-center space-x-2">
//                                 <FontAwesomeIcon icon={faGithub} size="lg" className='mr-3' />
//                                 {isEditing ? (
//                                     <input
//                                         type="url"
//                                         value={profileData.socialLinks.github}
//                                         onChange={(e) => handleSocialLinkChange('github', e.target.value)}
//                                         className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
//                                         placeholder="GitHub profile"
//                                     />
//                                 ) : (
//                                     <span className="text-sm text-gray-600">{profileData.socialLinks.github || 'GitHub not provided'}</span>
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     {/* Specialties */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <div className="flex justify-between items-center mb-4">
//                             <h3 className="text-lg font-semibold">🌟 Specialties</h3>
//                             {isEditing && (
//                                 <button onClick={() => setIsSpecialtyModalOpen(true)} className="text-blue-500 hover:text-blue-400">
//                                     <Plus className="w-4 h-4" />
//                                 </button>
//                             )}
//                         </div>
//                         <div className="flex flex-wrap gap-2">
//                             {profileData.specialties.length > 0 ? (
//                                 profileData.specialties.map((spec, index) => (
//                                     <div key={index} className="relative">
//                                         <span className="bg-blue-200 text-xs px-3 py-1 rounded-full font-medium">{spec}</span>
//                                         {isEditing && (
//                                             <button onClick={() => removeSpecialty(index)}
//                                                 className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">×</button>
//                                         )}
//                                     </div>
//                                 ))
//                             ) : (
//                                 <span className="text-gray-500 text-sm">No specialties added yet</span>
//                             )}
//                         </div>
//                     </div>

//                     {/* Languages */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <div className="flex justify-between items-center mb-4">
//                             <h3 className="text-lg font-semibold">  <FontAwesomeIcon icon={faLanguage} className='px-2' />Languages</h3>
//                             {isEditing && (
//                                 <button onClick={() => setIsLanguageModalOpen(true)} className="text-blue-500 hover:text-blue-400">
//                                     <Plus className="w-4 h-4" />
//                                 </button>
//                             )}
//                         </div>
//                         <div className="flex flex-wrap gap-2">
//                             {profileData.languages.length > 0 ? (
//                                 profileData.languages.map((lang, index) => (
//                                     <div key={index} className="relative">
//                                         <span className="bg-green-200 text-xs px-3 py-1 rounded-full font-medium">{lang}</span>
//                                         {isEditing && (
//                                             <button onClick={() => removeLanguage(index)}
//                                                 className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">×</button>
//                                         )}
//                                     </div>
//                                 ))
//                             ) : (
//                                 <span className="text-gray-500 text-sm">No languages added yet</span>
//                             )}
//                         </div>
//                     </div>
//                 </div>

//                 {/* Right Panel */}
//                 <div className="space-y-6 lg:col-span-2">
//                     {/* Bio */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4">📝 About</h3>
//                         {isEditing ? (
//                             <textarea
//                                 value={profileData.bio}
//                                 onChange={(e) => handleInputChange('bio', e.target.value)}
//                                 className="w-full bg-gray-100 border border-gray-300 rounded-lg p-3 text-sm resize-none h-24 text-gray-800"
//                                 placeholder="Tell us about yourself..."
//                             />
//                         ) : (
//                             <p className="text-gray-600 leading-relaxed">{profileData.bio || 'Bio not provided yet'}</p>
//                         )}
//                     </div>

//                     {/* Personal Information */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4">👤 Personal Information</h3>
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                             <div>
//                                 <label className="block text-sm text-gray-500 mb-2">Full Name</label>
//                                 {isEditing ? (
//                                     <input
//                                         type="text"
//                                         value={profileData.fullName}
//                                         onChange={(e) => handleInputChange('fullName', e.target.value)}
//                                         className="w-full bg-gray-100 border border-gray-300 rounded-lg p-3 text-sm text-gray-800"
//                                         placeholder="Your full name"
//                                     />
//                                 ) : (
//                                     <p className="text-gray-600">{profileData.fullName || 'Not provided'}</p>
//                                 )}
//                             </div>
//                             <div>
//                                 <label className="block text-sm text-gray-500 mb-2">Location</label>
//                                 {isEditing ? (
//                                     <input
//                                         type="text"
//                                         value={profileData.location}
//                                         onChange={(e) => handleInputChange('location', e.target.value)}
//                                         className="w-full bg-gray-100 border border-gray-300 rounded-lg p-3 text-sm text-gray-800"
//                                         placeholder="City, Country"
//                                     />
//                                 ) : (
//                                     <p className="text-gray-600">{profileData.location || 'Not provided'}</p>
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     {/* Professional Information */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4 flex items-center">
//                             💼 Professional Information
//                         </h3>
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                             <div>
//                                 <label className="block text-sm text-gray-500 mb-2">Job Title</label>
//                                 {isEditing ? (
//                                     <input
//                                         type="text"
//                                         value={profileData.jobTitle}
//                                         onChange={(e) => handleInputChange('jobTitle', e.target.value)}
//                                         className="w-full bg-gray-100 border border-gray-300 rounded-lg p-3 text-sm text-gray-800"
//                                         placeholder="Your job title"
//                                     />
//                                 ) : (
//                                     <p className="text-gray-600">{profileData.jobTitle || 'Not provided'}</p>
//                                 )}
//                             </div>
//                             <div>
//                                 <label className="block text-sm text-gray-500 mb-2">Company</label>
//                                 {isEditing ? (
//                                     <input
//                                         type="text"
//                                         value={profileData.company}
//                                         onChange={(e) => handleInputChange('company', e.target.value)}
//                                         className="w-full bg-gray-100 border border-gray-300 rounded-lg p-3 text-sm text-gray-800"
//                                         placeholder="Company name"
//                                     />
//                                 ) : (
//                                     <p className="text-gray-600">{profileData.company || 'Not provided'}</p>
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     {/* Education */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4 flex items-center text-black">
//                             🎓 Education
//                         </h3>
//                         {isEditing ? (
//                             <textarea
//                                 value={profileData.education}
//                                 onChange={(e) => handleInputChange('education', e.target.value)}
//                                 className="w-full p-3 rounded-lg bg-gray-100 text-black border border-gray-300"
//                                 rows={4}
//                                 placeholder='Tell us about your eduction...'
//                             />
//                         ) : (
//                             <p className="text-gray-600">{profileData.education || 'No education details available.'}</p>
//                         )}
//                     </div>

//                     {/* Experience */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4 flex items-center text-black">
//                             💼 Experience
//                         </h3>
//                         {isEditing ? (
//                             <textarea
//                                 value={profileData.experience}
//                                 onChange={(e) => handleInputChange('experience', e.target.value)}
//                                 className="w-full p-3 rounded-lg bg-gray-100 text-black border border-gray-300"
//                                 rows={4}
//                                 placeholder='Tell us about your experience...'
//                             />
//                         ) : (
//                             <p className="text-gray-600">{profileData.experience || 'No experience details available.'}</p>
//                         )}
//                     </div>

//                     {/* Skills */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4 flex items-center text-black">
//                             🛠 Skills
//                         </h3>
//                         {isEditing ? (
//                             <textarea
//                                 value={profileData.skills}
//                                 onChange={(e) => handleInputChange('skills', e.target.value)}
//                                 className="w-full p-3 rounded-lg bg-gray-100 text-black border border-gray-300"
//                                 rows={4}
//                                 placeholder='Tell us about your skills...'
//                             />
//                         ) : (
//                             <p className="text-gray-600">{profileData.skills || 'No skills listed.'}</p>
//                         )}
//                     </div>

//                     {/* Save/Cancel Buttons */}
//                     {isEditing && (
//                         <div className="flex justify-end space-x-4 mt-6">
//                             <button
//                                 onClick={handleSave}
//                                 className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
//                             >
//                                 Save
//                             </button>
//                             <button
//                                 onClick={handleCancel}
//                                 className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
//                             >
//                                 Cancel
//                             </button>
//                         </div>
//                     )}
//                 </div>
//             </div>

//             {/* Specialty Modal */}
//             <ModalInput
//                 isOpen={isSpecialtyModalOpen}
//                 onClose={() => setIsSpecialtyModalOpen(false)}
//                 onSubmit={handleAddSpecialty}
//                 value={newSpecialty}
//                 setValue={setNewSpecialty}
//                 onChange={(e) => setNewSpecialty(e.target.value)}
//                 title="Add Specialty"
//                 placeholder="Enter a specialty"
//             />

//             {/* Language Modal */}
//             <ModalInput
//                 isOpen={isLanguageModalOpen}
//                 onClose={() => setIsLanguageModalOpen(false)}
//                 onSubmit={handleAddLanguage}
//                 value={newLanguage}
//                 setValue={setNewLanguage}
//                 onChange={(e) => setNewLanguage(e.target.value)}
//                 title="Add Language"
//                 placeholder="Enter a language"
//             />
//         </div>
//     );
// };

// export default ProfilePage;



// import React, { useState, useEffect } from 'react';
// import { User, Mail, Calendar, Settings, Edit3, MapPin, Link, Shield, Plus, Phone, Briefcase, GraduationCap } from 'lucide-react';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faLinkedin, faXTwitter, faGithub } from '@fortawesome/free-brands-svg-icons';
// import { faLanguage } from '@fortawesome/free-solid-svg-icons';

// import axios from 'axios';
// import ModalInput from './../components/InputModel';

// const ProfilePage = ({ userId }) => {
//     const [isEditing, setIsEditing] = useState(false);
//     const [isSpecialtyModalOpen, setIsSpecialtyModalOpen] = useState(false);
//     const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
//     const [newSpecialty, setNewSpecialty] = useState('');
//     const [newLanguage, setNewLanguage] = useState('');
//     // const [profileData, setProfileData] = useState({
//     //     userId: 0,
//     //     username: '',
//     //     picture: '',
//     //     email: '',
//     //     phone: '',
//     //     website: '',
//     //     fullName: '',
//     //     location: '',
//     //     bio: '',
//     //     jobTitle: '',
//     //     company: '',
//     //     education: '',
//     //     experience: '',
//     //     skills: '',
//     //     languages: [],
//     //     specialties: [],
//     //     socialLinks: []
//     // });
//     const [profileData, setProfileData] = useState({
//         userId: 1,
//         username: 'johndoe',
//         picture: 'https://i.pravatar.cc/150?img=3',
//         email: 'john.doe@example.com',
//         phone: '+1 (555) 123-4567',
//         website: 'https://johndoe.dev',
//         fullName: 'John Doe',
//         location: 'San Francisco, CA',
//         bio: 'Full-stack developer with 5+ years of experience building scalable web apps. Passionate about clean code and intuitive UX.',
//         jobTitle: 'Senior Software Engineer',
//         company: 'TechNova Inc.',
//         education: 'B.Sc. in Computer Science, Stanford University',
//         experience: '5 years at TechNova, 2 years at DevSolutions',
//         skills: 'JavaScript, React, Node.js, MongoDB, GraphQL, TypeScript',
//         languages: ['English', 'Spanish'],
//         specialties: ['Web Development', 'API Design', 'Performance Optimization'],
//         socialLinks: [
//             { platform: 'LinkedIn', url: 'https://linkedin.com/in/johndoe' },
//             { platform: 'GitHub', url: 'https://github.com/johndoe' },
//             { platform: 'Twitter', url: 'https://twitter.com/johndoe' },
//             { platform: 'Portfolio', url: 'https://johndoe.dev' }
//         ]
//     });
//     const [initialProfileData, setInitialProfileData] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);

//     // useEffect(() => {
//     //     const fetchProfile = async () => {
//     //         try {
//     //             setLoading(true);
//     //             const response = await axios.get(`http://localhost:5000/api/profile/${userId}`);
//     //             const data = response.data;
//     //             const socialLinksMap = data.socialLinks.reduce((acc, link) => ({
//     //                 ...acc,
//     //                 [link.platform.toLowerCase()]: { socialLinkId: link.socialLinkId, url: link.url }
//     //             }), { linkedin: { socialLinkId: null, url: '' }, twitter: { socialLinkId: null, url: '' }, github: { socialLinkId: null, url: '' } });
//     //             const formattedData = { ...data, socialLinks: socialLinksMap };
//     //             setProfileData(formattedData);
//     //             setInitialProfileData(formattedData);
//     //         } catch (err) {
//     //             setError('Failed to load profile');
//     //         } finally {
//     //             setLoading(false);
//     //         }
//     //     };
//     //     fetchProfile();
//     // }, [userId]);

//     const handleInputChange = (field, value) => {
//         setProfileData(prev => ({ ...prev, [field]: value }));
//     };

//     const handleSocialLinkChange = (platform, value) => {
//         setProfileData(prev => ({
//             ...prev,
//             socialLinks: { ...prev.socialLinks, [platform]: { ...prev.socialLinks[platform], url: value } }
//         }));
//     };

//     const handleAddSpecialty = async () => {
//         if (newSpecialty.trim()) {
//             try {
//                 const response = await axios.post('http://localhost:5000/api/profile/specialties', {
//                     userId,
//                     specialtyName: newSpecialty.trim()
//                 });
//                 setProfileData(prev => ({
//                     ...prev,
//                     specialties: [...prev.specialties, response.data]
//                 }));
//                 setNewSpecialty('');
//                 setIsSpecialtyModalOpen(false);
//             } catch (err) {
//                 setError('Failed to add specialty');
//             }
//         }
//     };

//     const handleAddLanguage = async () => {
//         if (newLanguage.trim()) {
//             try {
//                 const response = await axios.post('http://localhost:5000/api/profile/languages', {
//                     userId,
//                     languageName: newLanguage.trim()
//                 });
//                 setProfileData(prev => ({
//                     ...prev,
//                     languages: [...prev.languages, response.data]
//                 }));
//                 setNewLanguage('');
//                 setIsLanguageModalOpen(false);
//             } catch (err) {
//                 setError('Failed to add language');
//             }
//         }
//     };

//     const removeSpecialty = async (specialtyId) => {
//         try {
//             await axios.delete(`http://localhost:5000/api/profile/specialties/${specialtyId}`);
//             setProfileData(prev => ({
//                 ...prev,
//                 specialties: prev.specialties.filter(spec => spec.specialtyId !== specialtyId)
//             }));
//         } catch (err) {
//             setError('Failed to remove specialty');
//         }
//     };

//     const removeLanguage = async (languageId) => {
//         try {
//             await axios.delete(`http://localhost:5000/api/profile/languages/${languageId}`);
//             setProfileData(prev => ({
//                 ...prev,
//                 languages: prev.languages.filter(lang => lang.languageId !== languageId)
//             }));
//         } catch (err) {
//             setError('Failed to remove language');
//         }
//     };

//     const detectChangedSections = () => {
//         if (!initialProfileData) return [];
//         const changedSections = [];

//         // Contact Info
//         if (
//             profileData.email !== initialProfileData.email ||
//             profileData.phone !== initialProfileData.phone ||
//             profileData.website !== initialProfileData.website
//         ) {
//             changedSections.push({
//                 section: 'contact',
//                 data: {
//                     email: profileData.email,
//                     phone: profileData.phone,
//                     website: profileData.website
//                 }
//             });
//         }

//         // Personal Information
//         if (
//             profileData.fullName !== initialProfileData.fullName ||
//             profileData.location !== initialProfileData.location
//         ) {
//             changedSections.push({
//                 section: 'personal',
//                 data: {
//                     fullName: profileData.fullName,
//                     location: profileData.location
//                 }
//             });
//         }

//         // Professional Information
//         if (
//             profileData.jobTitle !== initialProfileData.jobTitle ||
//             profileData.company !== initialProfileData.company
//         ) {
//             changedSections.push({
//                 section: 'professional',
//                 data: {
//                     jobTitle: profileData.jobTitle,
//                     company: profileData.company
//                 }
//             });
//         }

//         // Bio
//         if (profileData.bio !== initialProfileData.bio) {
//             changedSections.push({
//                 section: 'bio',
//                 data: { bio: profileData.bio }
//             });
//         }

//         // Education
//         if (profileData.education !== initialProfileData.education) {
//             changedSections.push({
//                 section: 'education',
//                 data: { education: profileData.education }
//             });
//         }

//         // Experience
//         if (profileData.experience !== initialProfileData.experience) {
//             changedSections.push({
//                 section: 'experience',
//                 data: { experience: profileData.experience }
//             });
//         }

//         // Skills
//         if (profileData.skills !== initialProfileData.skills) {
//             changedSections.push({
//                 section: 'skills',
//                 data: { skills: profileData.skills }
//             });
//         }

//         // Social Links
//         const socialLinkChanges = [];
//         for (const platform of ['linkedin', 'twitter', 'github']) {
//             const current = profileData.socialLinks[platform];
//             const initial = initialProfileData.socialLinks[platform];
//             if (current.url !== initial.url) {
//                 socialLinkChanges.push({ platform, ...current });
//             }
//         }
//         if (socialLinkChanges.length > 0) {
//             changedSections.push({
//                 section: 'socialLinks',
//                 data: socialLinkChanges
//             });
//         }

//         return changedSections;
//     };

//     const handleSave = async () => {
//         try {
//             const changedSections = detectChangedSections();

//             for (const { section, data } of changedSections) {
//                 if (section === 'socialLinks') {
//                     for (const link of data) {
//                         if (link.socialLinkId) {
//                             await axios.patch(`http://localhost:5000/api/profile/sociallinks/${link.socialLinkId}`, { url: link.url });
//                         } else if (link.url) {
//                             await axios.post('http://localhost:5000/api/profile/sociallinks', {
//                                 userId,
//                                 platform: link.platform,
//                                 url: link.url
//                             });
//                         }
//                     }
//                 } else {
//                     await axios.patch(`http://localhost:5000/api/profile/${userId}/${section}`, data);
//                 }
//             }

//             // Refetch profile to sync with backend
//             const response = await axios.get(`http://localhost:5000/api/profile/${userId}`);
//             const data = response.data;
//             const socialLinksMap = data.socialLinks.reduce((acc, link) => ({
//                 ...acc,
//                 [link.platform.toLowerCase()]: { socialLinkId: link.socialLinkId, url: link.url }
//             }), { linkedin: { socialLinkId: null, url: '' }, twitter: { socialLinkId: null, url: '' }, github: { socialLinkId: null, url: '' } });
//             const formattedData = { ...data, socialLinks: socialLinksMap };
//             setProfileData(formattedData);
//             setInitialProfileData(formattedData);

//             setIsEditing(false);
//         } catch (err) {
//             setError('Failed to save profile');
//         }
//     };

//     const handleCancel = () => {
//         setIsEditing(false);
//         setProfileData(initialProfileData); // Reset to initial state
//     };

//     // if (loading) return <div>Loading...</div>;
//     // if (error) return <div>Error: {error}</div>;

//     return (
//         <div className="min-h-screen bg-[#f7fafc] text-gray-800">
//             {/* Header */}
//             <div className="bg-gradient-to-r bg-[#f7fafc] px-6 py-8">
//                 <div className="max-w-4xl mx-auto">
//                     <div className="flex items-start justify-between">
//                         <div className="flex items-center space-x-6">
//                             <div className="relative">
//                                 <img
//                                     src={profileData.picture}
//                                     alt="Profile"
//                                     className="w-24 h-24 rounded-full border-4 border-gray-300 shadow-lg"
//                                 />
//                                 {profileData.verified && (
//                                     <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-1">
//                                         <Shield className="w-4 h-4 text-white" />
//                                     </div>
//                                 )}
//                             </div>
//                             <div className="space-y-2">
//                                 <div className="flex items-center space-x-3">
//                                     <h1 className="text-3xl font-bold">
//                                         {profileData.fullName || profileData.username}
//                                     </h1>
//                                 </div>
//                                 <p className="text-gray-600 text-lg">@{profileData.username}</p>
//                                 {profileData.jobTitle && profileData.company && (
//                                     <p className="text-gray-600 text-sm">{profileData.jobTitle} at {profileData.company}</p>
//                                 )}
//                                 <div className="flex items-center space-x-4 text-sm text-gray-600">
//                                     {profileData.location && (
//                                         <div className="flex items-center space-x-1">
//                                             <MapPin className="w-4 h-4" />
//                                             <span>{profileData.location}</span>
//                                         </div>
//                                     )}
//                                     <div className="flex items-center space-x-1">
//                                         <Calendar className="w-4 h-4" />
//                                         <span>Joined {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                         <button
//                             onClick={() => setIsEditing(!isEditing)}
//                             className="flex items-center space-x-2 bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg"
//                         >
//                             {isEditing ? <Settings className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
//                             <span>{isEditing ? 'Save' : 'Edit'}</span>
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             {/* Main Section */}
//             <div className="max-w-4xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
//                 {/* Left Panel */}
//                 <div className="space-y-6 lg:col-span-1">
//                     {/* Contact Info */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4">📩 Contact Info</h3>
//                         <div className="space-y-3">
//                             <div className="flex items-center space-x-3">
//                                 <Mail className="w-4 h-4 text-gray-500" />
//                                 {isEditing ? (
//                                     <input
//                                         type="email"
//                                         value={profileData.email}
//                                         onChange={(e) => handleInputChange('email', e.target.value)}
//                                         className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
//                                     />
//                                 ) : (
//                                     <span
//                                         className="text-sm text-gray-600 truncate w-full"
//                                         title={profileData.email}
//                                     >
//                                         {profileData.email}
//                                     </span>
//                                 )}
//                             </div>
//                             <div className="flex items-center space-x-3">
//                                 <Phone className="w-4 h-4 text-gray-500" />
//                                 {isEditing ? (
//                                     <input
//                                         type="tel"
//                                         value={profileData.phone}
//                                         onChange={(e) => handleInputChange('phone', e.target.value)}
//                                         className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
//                                         placeholder="Phone number"
//                                     />
//                                 ) : (
//                                     <span
//                                         className="text-sm text-gray-600 truncate w-full"
//                                         title={profileData.phone || 'Phone not provided'}
//                                     >
//                                         {profileData.phone || 'Phone not provided'}
//                                     </span>
//                                 )}
//                             </div>
//                             <div className="flex items-center space-x-3">
//                                 <Link className="w-4 h-4 text-gray-500" />
//                                 {isEditing ? (
//                                     <input
//                                         type="url"
//                                         value={profileData.website}
//                                         onChange={(e) => handleInputChange('website', e.target.value)}
//                                         className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
//                                         placeholder="https://your-website.com"
//                                     />
//                                 ) : (
//                                     profileData.website ? (
//                                         <a
//                                             href={profileData.website}
//                                             className="text-sm text-blue-500 hover:underline truncate w-full"
//                                             title={profileData.website}
//                                         >
//                                             {profileData.website}
//                                         </a>
//                                     ) : (
//                                         <span
//                                             className="text-sm text-gray-500 truncate w-full"
//                                             title="Website not provided"
//                                         >
//                                             Website not provided
//                                         </span>
//                                     )
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     {/* Social Links */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4">🔗 Social Links</h3>
//                         <div className="space-y-3">
//                             <div className="flex items-center space-x-3">
//                                 <FontAwesomeIcon icon={faLinkedin} size="lg" className="mr-3" />
//                                 {isEditing ? (
//                                     <input
//                                         type="url"
//                                         value={profileData.socialLinks[0]?.url}
//                                         onChange={(e) => handleSocialLinkChange('linkedin', e.target.value)}
//                                         className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
//                                         placeholder="LinkedIn profile"
//                                     />
//                                 ) : (
//                                     <span
//                                         className="text-sm text-gray-600 truncate w-full"
//                                         title={profileData.socialLinks[0]?.url || 'LinkedIn not provided'}
//                                     >
//                                         {profileData.socialLinks[0]?.url || 'LinkedIn not provided'}
//                                     </span>
//                                 )}
//                             </div>
//                             <div className="flex items-center space-x-3">
//                                 <FontAwesomeIcon icon={faXTwitter} size="lg" className="mr-3" />
//                                 {isEditing ? (
//                                     <input
//                                         type="url"
//                                         value={profileData.socialLinks[1]?.url}
//                                         onChange={(e) => handleSocialLinkChange('twitter', e.target.value)}
//                                         className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
//                                         placeholder="Twitter profile"
//                                     />
//                                 ) : (
//                                     <span
//                                         className="text-sm text-gray-600 truncate w-full"
//                                         title={profileData.socialLinks[1]?.url || 'Twitter not provided'}
//                                     >
//                                         {profileData.socialLinks[1]?.url || 'Twitter not provided'}
//                                     </span>
//                                 )}
//                             </div>
//                             <div className="flex items-center space-x-2">
//                                 <FontAwesomeIcon icon={faGithub} size="lg" className="mr-3" />
//                                 {isEditing ? (
//                                     <input
//                                         type="url"
//                                         value={profileData.socialLinks[2]?.url}
//                                         onChange={(e) => handleSocialLinkChange('github', e.target.value)}
//                                         className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
//                                         placeholder="GitHub profile"
//                                     />
//                                 ) : (
//                                     <span
//                                         className="text-sm text-gray-600 truncate w-full"
//                                         title={profileData.socialLinks[2]?.url || 'GitHub not provided'}
//                                     >
//                                         {profileData.socialLinks[2]?.url || 'GitHub not provided'}
//                                     </span>
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     {/* Specialties */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <div className="flex justify-between items-center mb-4">
//                             <h3 className="text-lg font-semibold">🌟 Specialties</h3>
//                             {isEditing && (
//                                 <button onClick={() => setIsSpecialtyModalOpen(true)} className="text-blue-500 hover:text-blue-400">
//                                     <Plus className="w-4 h-4" />
//                                 </button>
//                             )}
//                         </div>
//                         <div className="flex flex-wrap gap-2">
//                             {profileData.specialties.length > 0 ? (
//                                 profileData.specialties.map((spec) => (
//                                     <div key={spec.specialtyId} className="relative">
//                                         <span className="bg-blue-200 text-xs px-3 py-1 rounded-full font-medium">{spec.specialtyName}</span>
//                                         {isEditing && (
//                                             <button onClick={() => removeSpecialty(spec.specialtyId)}
//                                                 className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">×</button>
//                                         )}
//                                     </div>
//                                 ))
//                             ) : (
//                                 <span className="text-gray-500 text-sm">No specialties added yet</span>
//                             )}
//                         </div>
//                     </div>

//                     {/* Languages */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <div className="flex justify-between items-center mb-4">
//                             <h3 className="text-lg font-semibold">  <FontAwesomeIcon icon={faLanguage} className='px-2' />Languages</h3>
//                             {isEditing && (
//                                 <button onClick={() => setIsLanguageModalOpen(true)} className="text-blue-500 hover:text-blue-400">
//                                     <Plus className="w-4 h-4" />
//                                 </button>
//                             )}
//                         </div>
//                         <div className="flex flex-wrap gap-2">
//                             {profileData.languages.length > 0 ? (
//                                 profileData.languages.map((lang) => (
//                                     <div key={lang.languageId} className="relative">
//                                         <span className="bg-green-200 text-xs px-3 py-1 rounded-full font-medium">{lang.languageName}</span>
//                                         {isEditing && (
//                                             <button onClick={() => removeLanguage(lang.languageId)}
//                                                 className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">×</button>
//                                         )}
//                                     </div>
//                                 ))
//                             ) : (
//                                 <span className="text-gray-500 text-sm">No languages added yet</span>
//                             )}
//                         </div>
//                     </div>
//                 </div>

//                 {/* Right Panel */}
//                 <div className="space-y-6 lg:col-span-2">
//                     {/* Bio */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4">📝 About</h3>
//                         {isEditing ? (
//                             <textarea
//                                 value={profileData.bio}
//                                 onChange={(e) => handleInputChange('bio', e.target.value)}
//                                 className="w-full bg-gray-100 border border-gray-300 rounded-lg p-3 text-sm resize-none h-24 text-gray-800"
//                                 placeholder="Tell us about yourself..."
//                             />
//                         ) : (
//                             <p className="text-gray-600 leading-relaxed">{profileData.bio || 'Bio not provided yet'}</p>
//                         )}
//                     </div>

//                     {/* Personal Information */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4">👤 Personal Information</h3>
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                             <div>
//                                 <label className="block text-sm text-gray-500 mb-2">Full Name</label>
//                                 {isEditing ? (
//                                     <input
//                                         type="text"
//                                         value={profileData.fullName}
//                                         onChange={(e) => handleInputChange('fullName', e.target.value)}
//                                         className="w-full bg-gray-100 border border-gray-300 rounded-lg p-3 text-sm text-gray-800"
//                                         placeholder="Your full name"
//                                     />
//                                 ) : (
//                                     <p className="text-gray-600">{profileData.fullName || 'Not provided'}</p>
//                                 )}
//                             </div>
//                             <div>
//                                 <label className="block text-sm text-gray-500 mb-2">Location</label>
//                                 {isEditing ? (
//                                     <input
//                                         type="text"
//                                         value={profileData.location}
//                                         onChange={(e) => handleInputChange('location', e.target.value)}
//                                         className="w-full bg-gray-100 border border-gray-300 rounded-lg p-3 text-sm text-gray-800"
//                                         placeholder="City, Country"
//                                     />
//                                 ) : (
//                                     <p className="text-gray-600">{profileData.location || 'Not provided'}</p>
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     {/* Professional Information */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4 flex items-center">
//                             💼 Professional Information
//                         </h3>
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                             <div>
//                                 <label className="block text-sm text-gray-500 mb-2">Job Title</label>
//                                 {isEditing ? (
//                                     <input
//                                         type="text"
//                                         value={profileData.jobTitle}
//                                         onChange={(e) => handleInputChange('jobTitle', e.target.value)}
//                                         className="w-full bg-gray-100 border border-gray-300 rounded-lg p-3 text-sm text-gray-800"
//                                         placeholder="Your job title"
//                                     />
//                                 ) : (
//                                     <p className="text-gray-600">{profileData.jobTitle || 'Not provided'}</p>
//                                 )}
//                             </div>
//                             <div>
//                                 <label className="block text-sm text-gray-500 mb-2">Company</label>
//                                 {isEditing ? (
//                                     <input
//                                         type="text"
//                                         value={profileData.company}
//                                         onChange={(e) => handleInputChange('company', e.target.value)}
//                                         className="w-full bg-gray-100 border border-gray-300 rounded-lg p-3 text-sm text-gray-800"
//                                         placeholder="Company name"
//                                     />
//                                 ) : (
//                                     <p className="text-gray-600">{profileData.company || 'Not provided'}</p>
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     {/* Education */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4 flex items-center text-black">
//                             🎓 Education
//                         </h3>
//                         {isEditing ? (
//                             <textarea
//                                 value={profileData.education}
//                                 onChange={(e) => handleInputChange('education', e.target.value)}
//                                 className="w-full p-3 rounded-lg bg-gray-100 text-black border border-gray-300"
//                                 rows={4}
//                                 placeholder='Tell us about your education...'
//                             />
//                         ) : (
//                             <p className="text-gray-600">{profileData.education || 'No education details available.'}</p>
//                         )}
//                     </div>

//                     {/* Experience */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4 flex items-center text-black">
//                             💼 Experience
//                         </h3>
//                         {isEditing ? (
//                             <textarea
//                                 value={profileData.experience}
//                                 onChange={(e) => handleInputChange('experience', e.target.value)}
//                                 className="w-full p-3 rounded-lg bg-gray-100 text-black border border-gray-300"
//                                 rows={4}
//                                 placeholder='Tell us about your experience...'
//                             />
//                         ) : (
//                             <p className="text-gray-600">{profileData.experience || 'No experience details available.'}</p>
//                         )}
//                     </div>

//                     {/* Skills */}
//                     <div className="bg-white border border-gray-300 rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4 flex items-center text-black">
//                             🛠 Skills
//                         </h3>
//                         {isEditing ? (
//                             <textarea
//                                 value={profileData.skills}
//                                 onChange={(e) => handleInputChange('skills', e.target.value)}
//                                 className="w-full p-3 rounded-lg bg-gray-100 text-black border border-gray-300"
//                                 rows={4}
//                                 placeholder='Tell us about your skills...'
//                             />
//                         ) : (
//                             <p className="text-gray-600">{profileData.skills || 'No skills listed.'}</p>
//                         )}
//                     </div>

//                     {/* Save/Cancel Buttons */}
//                     {isEditing && (
//                         <div className="flex justify-end space-x-4 mt-6">
//                             <button
//                                 onClick={handleSave}
//                                 className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
//                             >
//                                 Save
//                             </button>
//                             <button
//                                 onClick={handleCancel}
//                                 className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
//                             >
//                                 Cancel
//                             </button>
//                         </div>
//                     )}
//                 </div>
//             </div>

//             {/* Specialty Modal */}
//             <ModalInput
//                 isOpen={isSpecialtyModalOpen}
//                 onClose={() => setIsSpecialtyModalOpen(false)}
//                 onSubmit={handleAddSpecialty}
//                 value={newSpecialty}
//                 setValue={setNewSpecialty}
//                 onChange={(e) => setNewSpecialty(e.target.value)}
//                 title="Add Specialty"
//                 placeholder="Enter a specialty"
//             />

//             {/* Language Modal */}
//             <ModalInput
//                 isOpen={isLanguageModalOpen}
//                 onClose={() => setIsLanguageModalOpen(false)}
//                 onSubmit={handleAddLanguage}
//                 value={newLanguage}
//                 setValue={setNewLanguage}
//                 onChange={(e) => setNewLanguage(e.target.value)}
//                 title="Add Language"
//                 placeholder="Enter a language"
//             />
//         </div>
//     );
// };

// export default ProfilePage;

import React, { useState, useEffect } from 'react';
import { User, Mail, Calendar, Settings, Edit3, MapPin, Link, Shield, Plus, Phone, Briefcase, GraduationCap, X, Save, Trash2 } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faXTwitter, faGithub } from '@fortawesome/free-brands-svg-icons';
import { faLanguage } from '@fortawesome/free-solid-svg-icons';
import axios, { HttpStatusCode } from 'axios';
import ModalInput from './../components/InputModel';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Pic from '../assets/user.png'


// --- NEW COMPONENT FOR TAG-BASED INPUT ---
// A reusable component for handling skills or other tag-like inputs.
const TagInput = ({ tags, setTags }) => {
    const [inputValue, setInputValue] = useState('');

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && inputValue.trim() !== '') {
            e.preventDefault();
            if (!tags.includes(inputValue.trim())) {
                setTags([...tags, inputValue.trim()]);
            }
            setInputValue('');
        }
    };

    const removeTag = (tagToRemove) => {
        setTags(tags.filter(tag => tag !== tagToRemove));
    };

    return (
        <div>
            <div className="flex flex-wrap gap-2 mb-2">
                {tags.map((tag, index) => (
                    <div key={index} className="flex items-center bg-gray-200 text-gray-800 text-sm font-medium px-3 py-1 rounded-full">
                        {tag}
                        <button onClick={() => removeTag(tag)} className="ml-2 text-gray-500 hover:text-gray-800">
                            <X size={14} />
                        </button>
                    </div>
                ))}
            </div>
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full p-3 rounded-lg bg-gray-100 text-black border border-gray-300"
                placeholder="Add a skill and press Enter..."
            />
        </div>
    );
};


const ProfilePage = () => {

    const user = JSON.parse(localStorage.getItem("user"));
    const userId = user.id;
    const [isEditing, setIsEditing] = useState(false);
    const [isSpecialtyModalOpen, setIsSpecialtyModalOpen] = useState(false);
    const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
    const [newSpecialty, setNewSpecialty] = useState('');
    const [newLanguage, setNewLanguage] = useState('');

    const handleAddSpecialty = async () => {
        if (newSpecialty.trim()) {
            try {
                // const response = await axios.post('http://localhost:5000/api/profile/specialties', {
                //     userId,
                //     specialtyName: newSpecialty.trim()
                // });
                // console.log(newSpecialty)
                setProfileData(prev => ({
                    ...prev,
                    specialties: [...prev.specialties, newSpecialty.trim()]
                }));
                setNewSpecialty('');
                setIsSpecialtyModalOpen(false);
            } catch (err) {
                setError('Failed to add specialty');
            }
        }
    };

    const handleAddLanguage = async () => {
        if (newLanguage.trim()) {
            try {
                // const response = await axios.post('http://localhost:5000/api/profile/languages', {
                //     userId,
                //     languageName: newLanguage.trim()
                // });
                setProfileData(prev => ({
                    ...prev,
                    languages: [...prev.languages, newLanguage.trim()]
                }));
                setNewLanguage('');
                setIsLanguageModalOpen(false);
            } catch (err) {
                setError('Failed to add language');
            }
        }
    };

    // --- RESTRUCTURED PROFILE DATA ---
    // Skills, Experience, and Education are now structured for better UI rendering.
    const [profileData, setProfileData] = useState({
        userId: 1,
        username: user.name || "",
        picture: user.picture || Pic,
        email: user.email || "",
        phone: user.phone || "",
        website: user.website || "",
        fullName: user.name || "",
        location: user.location || "",
        bio: user.bio || "",
        jobTitle: user.jobTitle || "",
        company: user.company || "",
        // Education is now an array of objects
        education: [],
        // Experience is now an array of objects
        experience: [],
        // Skills are now an array of strings for easy tag management
        skills: [],
        languages: [],
        specialties: [],
        // Social links as a key-value object for easier access
        socialLinks: {
            linkedin: user.linkedin || "",
            github: user.github || "",
            twitter: user.twitter || "",
        }
    });

    const [initialProfileData, setInitialProfileData] = useState(null);
    const [saveStatus, setSaveStatus] = useState(''); // For save feedback message
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    // This useEffect now just sets the initial state for demo purposes.
    // In a real app, it would fetch from an API.
    useEffect(() => {
        console.log(userId);

        const fetchData = async () => {
            try {
                const response = await axios.get(`http://localhost:5158/api/UserProfiles/${userId}`);
                console.log(response);
                setInitialProfileData(JSON.parse(JSON.stringify(response.data))); // Deep copy
                // setProfileData(response.data)
            } catch (err) {
                console.error("Error fetching profile:", error);
            }
        }
        fetchData();
        setLoading(false);
    }, []);

    // --- GENERIC INPUT HANDLERS ---
    const handleInputChange = (field, value) => {
        setProfileData(prev => ({ ...prev, [field]: value }));
    };

    const handleSocialLinkChange = (platform, value) => {
        setProfileData(prev => ({
            ...prev,
            socialLinks: { ...prev.socialLinks, [platform]: value }
        }));
    };

    // --- HANDLERS FOR STRUCTURED FIELDS (EXPERIENCE, EDUCATION, SKILLS) ---
    const handleExperienceChange = (index, field, value) => {
        const updatedExperience = [...profileData.experience];
        updatedExperience[index] = { ...updatedExperience[index], [field]: value };
        setProfileData(prev => ({ ...prev, experience: updatedExperience }));
    };

    const addExperience = () => {
        setProfileData(prev => ({
            ...prev,
            experience: [...prev.experience, { id: Date.now(), title: '', company: '', dates: '', description: '' }]
        }));
    };

    const removeExperience = (index) => {
        setProfileData(prev => ({
            ...prev,
            experience: prev.experience.filter((_, i) => i !== index)
        }));
    };

    const handleEducationChange = (index, field, value) => {
        const updatedEducation = [...profileData.education];
        updatedEducation[index] = { ...updatedEducation[index], [field]: value };
        setProfileData(prev => ({ ...prev, education: updatedEducation }));
    };

    const addEducation = () => {
        setProfileData(prev => ({
            ...prev,
            education: [...prev.education, { id: Date.now(), degree: '', institution: '', years: '' }]
        }));
    };

    const removeEducation = (index) => {
        setProfileData(prev => ({
            ...prev,
            education: prev.education.filter((_, i) => i !== index)
        }));
    };

    const handleSetSkills = (newSkills) => {
        console.log('skill update');
        setProfileData(prev => ({ ...prev, skills: newSkills }))
    }

    // --- SAVE AND CANCEL LOGIC ---
    // const handleSave = async () => {
    //     // Here you would put your API call to save the data
    //     console.log("Saving data:", profileData);
    //     setInitialProfileData(JSON.parse(JSON.stringify(profileData))); // Update the initial state
    //     setIsEditing(false);

    //     // --- NEW: Visual feedback on save ---
    //     setSaveStatus('Profile updated successfully!');
    //     setTimeout(() => setSaveStatus(''), 3000); // Clear message after 3 seconds
    // };

    const handleSave = () => {
        // Basic validation before save
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(profileData.email)) {
            toast.error('Please enter a valid email address.', { position: "top-center", autoClose: 1000 });
            return;
        }
        if (profileData.phone && profileData.phone.length !== 10) {
            toast.error('Phone number must be 10 digits.', { position: "top-center", autoClose: 1000 });
            return;
        }
        console.log("Saving data:", profileData);
        setInitialProfileData(JSON.parse(JSON.stringify(profileData)));
        setIsEditing(false);
        toast.success('Profile updated successfully!', { position: "top-center", autoClose: 1000 });

        // setSaveStatus('Profile updated successfully!');
        // setTimeout(() => setSaveStatus(''), 3000); // Clear message after 3 seconds
        // Add API call or other save logic here
    };

    const handleCancel = () => {
        setProfileData(initialProfileData);
        setIsEditing(false);
    };

    const removeSpecialty = (index) => {
        setProfileData(prev => ({
            ...prev,
            specialties: prev.specialties.filter((_, i) => i !== index)
        }));
    };

    const removeLanguage = (index) => {
        setProfileData(prev => ({
            ...prev,
            languages: prev.languages.filter((_, i) => i !== index)
        }));
    };

    const truncateText = (text, maxLength) => {
        if (!text || text.length <= maxLength) return text;
        return text.slice(0, maxLength - 3) + '...';
    };

    const truncateUrl = (url, maxLength = 28) => {
        if (!url || url.length <= maxLength) return url;
        return url.slice(0, maxLength - 3) + '...';
    };

    // --- UPDATED EDIT BUTTON LOGIC ---
    const renderEditControls = () => {
        if (isEditing) {
            return (
                <div className="flex items-center space-x-3">
                    <button
                        onClick={handleSave}
                        className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
                    >
                        <Save className="w-4 h-4" />
                        <span>Save</span>
                    </button>
                    <button
                        onClick={handleCancel}
                        className="flex items-center space-x-2 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
                    >
                        <X className="w-4 h-4" />
                        <span>Cancel</span>
                    </button>
                </div>
            );
        }
        return (
            <button
                onClick={() => setIsEditing(true)}
                className="flex items-center space-x-2 bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg"
            >
                <Edit3 className="w-4 h-4" />
                <span>Edit</span>
            </button>
        );
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="min-h-screen bg-[#f7fafc] text-gray-800">
            {/* --- NEW: SAVE STATUS MESSAGE --- */}


            {/* Header */}
            <div className="bg-gradient-to-r bg-[#f7fafc] px-6 py-8">
                <div className="max-w-4xl mx-auto">
                    <div className="flex items-start justify-between">
                        {/* ... (Header content remains mostly the same) ... */}
                        <div className="flex items-center space-x-6">
                            <div className="relative">
                                <img
                                    alt="Profile"
                                    src={profileData.picture}
                                    className="w-24 h-24 rounded-full border-4 border-gray-300 shadow-lg"
                                />
                                {profileData.verified && (
                                    <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-1">
                                        <Shield className="w-4 h-4 text-white" />
                                    </div>
                                )}
                            </div>
                            <div className="space-y-2 scro">
                                <div className="flex items-center space-x-3">
                                    <h1 className="text-3xl font-bold">
                                        {truncateText(profileData.fullName || profileData.username, 20)}
                                    </h1>
                                </div>
                                {/* <p className="text-gray-600 text-lg">@{profileData.username}</p> */}
                                {/* {profileData.jobTitle && profileData.company && (
                                    <p className="text-gray-600 text-sm">{profileData.jobTitle} at {profileData.company}</p>
                                )} */}
                                <div className="flex items-center space-x-4 text-sm text-gray-600">
                                    {profileData.email && (
                                        <div className="flex items-center space-x-1">
                                            {/* <MapPin className="w-4 h-4" /> */}
                                            <span>{truncateText(profileData.email, 20)}</span>
                                        </div>
                                    )}
                                    {/* <div className="flex items-center space-x-1">
                                        <Calendar className="w-4 h-4" />
                                        <span>Joined {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                                    </div> */}
                                </div>
                            </div>
                        </div>
                        {/* <button
                             onClick={() => setIsEditing(!isEditing)}
                             className="flex items-center space-x-2 bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg"
                         >
                             {isEditing ? <Settings className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
                             <span>{isEditing ? 'Save' : 'Edit'}</span>
                         </button> */}
                        {renderEditControls()}
                    </div>
                </div>
            </div>

            {/* Main Section */}
            <div className="max-w-4xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* ... (Left panel: Contact, Social, Specialties, Languages remains mostly the same, just updated to use new socialLinks state structure) ... */}
                <div className="space-y-6 lg:col-span-1">
                    {/* Contact Info */}
                    <div className="bg-white border border-gray-300 rounded-xl p-6">
                        <h3 className="text-lg font-semibold mb-4">📩 Contact Info</h3>
                        <div className="space-y-3">
                            <div className="flex items-center space-x-3">
                                <Mail className="w-4 h-4 text-gray-500" />
                                {isEditing ? (
                                    <input
                                        type="email"
                                        value={profileData.email}
                                        onChange={(e) => handleInputChange('email', e.target.value)}
                                        className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
                                    />
                                ) : (
                                    <span
                                        className="text-sm text-gray-600 truncate w-full"
                                        title={profileData.email}
                                    >
                                        {profileData.email}
                                    </span>
                                )}
                            </div>
                            <div className="flex items-center space-x-3">
                                <Phone className="w-4 h-4 text-gray-500" />
                                {isEditing ? (
                                    <input
                                        type="tel"
                                        value={profileData.phone}
                                        onChange={(e) => handleInputChange('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                                        className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
                                        placeholder="Phone number"
                                        maxLength={10}
                                    />
                                ) : (
                                    <span
                                        className="text-sm text-gray-600 truncate w-full"
                                        title={profileData.phone || 'Phone not provided'}
                                    >
                                        {profileData.phone || 'Phone not provided'}
                                    </span>
                                )}
                            </div>
                            <div className="flex items-center space-x-3">
                                <Link className="w-4 h-4 text-gray-500" />
                                {isEditing ? (
                                    <input
                                        type="url"
                                        value={profileData.website}
                                        onChange={(e) => handleInputChange('website', e.target.value)}
                                        className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
                                        placeholder="https://your-website.com"
                                    />
                                ) : (
                                    profileData.website ? (
                                        <a
                                            href={profileData.website}
                                            className="text-sm text-blue-500 hover:underline truncate w-full"
                                            title={profileData.website}
                                        >
                                            {profileData.website}
                                        </a>
                                    ) : (
                                        <span
                                            className="text-sm text-gray-500 truncate w-full"
                                            title="Website not provided"
                                        >
                                            Website not provided
                                        </span>
                                    )
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="bg-white border border-gray-300 rounded-xl p-6">
                        <h3 className="text-lg font-semibold mb-4">🔗 Social Links</h3>
                        <div className="space-y-3">
                            <div className="flex items-center space-x-3">
                                <FontAwesomeIcon icon={faLinkedin} size="lg" className="mr-3" />
                                {isEditing ? (
                                    <input
                                        type="url"
                                        value={profileData.socialLinks.linkedin}
                                        onChange={(e) => handleSocialLinkChange('linkedin', e.target.value)}
                                        className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
                                        placeholder="LinkedIn profile"
                                    />
                                ) : (
                                    profileData.socialLinks.linkedin ? (
                                        <a
                                            href={profileData.socialLinks.linkedin}
                                            className="text-sm text-blue-500 truncate w-full"
                                            title={profileData.socialLinks.linkedin || 'LinkedIn not provided'}
                                        >
                                            {profileData.socialLinks.linkedin}
                                        </a>
                                    ) :
                                        (
                                            <span
                                                className="text-sm text-gray-500 truncate w-full"
                                                title="LinkedIn not provided"
                                            >
                                                LinkedIn not provided
                                            </span>
                                        )

                                )}
                            </div>
                            <div className="flex items-center space-x-3">
                                <FontAwesomeIcon icon={faXTwitter} size="lg" className="mr-3" />
                                {isEditing ? (
                                    <input
                                        type="url"
                                        value={profileData.socialLinks.twitter}
                                        onChange={(e) => handleSocialLinkChange('twitter', e.target.value)}
                                        className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
                                        placeholder="Twitter profile"
                                    />
                                ) : (
                                    profileData.socialLinks.twitter ? (
                                        <a
                                            href={profileData.socialLinks.twitter}
                                            className="text-sm text-blue-500 truncate w-full"
                                            title={profileData.socialLinks.twitter || 'Twitter not provided'}
                                        >
                                            {profileData.socialLinks.twitter}
                                        </a>
                                    ) :
                                        (
                                            <span
                                                className="text-sm text-gray-500 truncate w-full"
                                                title="Twitter not provided"
                                            >
                                                Twitter not provided
                                            </span>
                                        )
                                )}
                            </div>
                            <div className="flex items-center space-x-2">
                                <FontAwesomeIcon icon={faGithub} size="lg" className="mr-3" />
                                {isEditing ? (
                                    <input
                                        type="url"
                                        value={profileData.socialLinks.github}
                                        onChange={(e) => handleSocialLinkChange('github', e.target.value)}
                                        className="bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm flex-1 text-gray-800"
                                        placeholder="GitHub profile"
                                    />
                                ) : (
                                    profileData.socialLinks.github ? (
                                        <a
                                            href={profileData.socialLinks.github}
                                            className="text-sm text-blue-500 truncate w-full"
                                            title={profileData.socialLinks.github || 'GitHub not provided'}
                                        >
                                            {profileData.socialLinks.github}
                                        </a>
                                    ) :
                                        (
                                            <span
                                                className="text-sm text-gray-500 truncate w-full"
                                                title="GitHub not provided"
                                            >
                                                GitHub not provided
                                            </span>
                                        )
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Specialties */}
                    <div className="bg-white border border-gray-300 rounded-xl p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">🌟 Specialties</h3>
                            {isEditing && (
                                <button onClick={() => setIsSpecialtyModalOpen(true)} className="text-blue-500 hover:text-blue-400">
                                    <Plus className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {profileData.specialties.length > 0 ? (
                                profileData.specialties.map((spec, index) => (
                                    <div key={index} className="relative">
                                        <span className="bg-blue-200 text-xs px-3 py-1 rounded-full font-medium">{spec}</span>
                                        {isEditing && (
                                            <button onClick={() => removeSpecialty(index)}
                                                className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">×</button>
                                        )}
                                    </div>
                                ))
                            ) : (
                                <span className="text-gray-500 text-sm">No specialties added yet</span>
                            )}
                        </div>
                    </div>

                    {/* Languages */}
                    <div className="bg-white border border-gray-300 rounded-xl p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">  <FontAwesomeIcon icon={faLanguage} className='px-2' />Languages</h3>
                            {isEditing && (
                                <button onClick={() => setIsLanguageModalOpen(true)} className="text-blue-500 hover:text-blue-400">
                                    <Plus className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {profileData.languages.length > 0 ? (
                                profileData.languages.map((lang, index) => (
                                    <div key={index} className="relative">
                                        <span className="bg-green-200 text-xs px-3 py-1 rounded-full font-medium">{lang}</span>
                                        {isEditing && (
                                            <button onClick={() => removeLanguage(index)}
                                                className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">×</button>
                                        )}
                                    </div>
                                ))
                            ) : (
                                <span className="text-gray-500 text-sm">No languages added yet</span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Panel */}
                <div className="space-y-6 lg:col-span-2">
                    {/* ... (Bio and Personal Information remain the same) ... */}
                    <div className="bg-white border border-gray-300 rounded-xl p-6">
                        <h3 className="text-lg font-semibold mb-4">📝 About</h3>
                        {isEditing ? (
                            <textarea
                                value={profileData.bio}
                                maxLength={500}
                                onChange={(e) => handleInputChange('bio', e.target.value)}
                                className="w-full bg-gray-100 border border-gray-300 rounded-lg p-3 text-sm resize-none h-24 text-gray-800"
                                placeholder="Tell us about yourself..."
                            />
                        ) : (
                            <p className="text-gray-600 text-justify leading-relaxed">{truncateText(profileData.bio || 'Bio not provided yet', 200)}</p>
                        )}
                    </div>
                    {/* Personal Information */}
                    <div className="bg-white border border-gray-300 rounded-xl p-6">
                        <h3 className="text-lg font-semibold mb-4">👤 Personal Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm text-gray-500 mb-2">Full Name</label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={profileData.fullName}
                                        maxLength={100}
                                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                                        className="w-full bg-gray-100 border border-gray-300 rounded-lg p-3 text-sm text-gray-800"
                                        placeholder="Your full name"
                                    />
                                ) : (
                                    <p className="text-gray-600">{truncateText(profileData.fullName || 'Not provided', 50)}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-2">Location</label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={profileData.location}
                                        onChange={(e) => handleInputChange('location', e.target.value)}
                                        className="w-full bg-gray-100 border border-gray-300 rounded-lg p-3 text-sm text-gray-800"
                                        placeholder="City, Country"
                                    />
                                ) : (
                                    <p className="text-gray-600">{profileData.location || 'Not provided'}</p>
                                )}
                            </div>
                        </div>
                    </div>
                    {/* Professional Information */}
                    <div className="bg-white border border-gray-300 rounded-xl p-6">
                        <h3 className="text-lg font-semibold mb-4 flex items-center">
                            💼 Professional Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm text-gray-500 mb-2">Job Title</label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={profileData.jobTitle}
                                        onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                                        className="w-full bg-gray-100 border border-gray-300 rounded-lg p-3 text-sm text-gray-800"
                                        placeholder="Your job title"
                                        maxLength={100}
                                    />
                                ) : (
                                    <p className="text-gray-600">{truncateText(profileData.jobTitle || 'Not provided', 50)}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm text-gray-500 mb-2">Company</label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={profileData.company}
                                        onChange={(e) => handleInputChange('company', e.target.value)}
                                        className="w-full bg-gray-100 border border-gray-300 rounded-lg p-3 text-sm text-gray-800"
                                        placeholder="Company name"
                                    />
                                ) : (
                                    <p className="text-gray-600">{profileData.company || 'Not provided'}</p>
                                )}
                            </div>
                        </div>
                    </div>
                    {/* --- REVISED: EDUCATION SECTION --- */}
                    < div className="bg-white border border-gray-300 rounded-xl p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold flex items-center text-black">🎓 Education</h3>
                            {isEditing && (
                                <button onClick={addEducation} className="flex items-center text-sm text-blue-500 hover:text-blue-700">
                                    <Plus size={16} className="mr-1" /> Add Education
                                </button>
                            )}
                        </div>
                        <div className="space-y-4">
                            {profileData.education.map((edu, index) => (
                                <div key={edu.id} className="relative">
                                    {isEditing ? (
                                        <div className="space-y-2 p-3 border rounded-lg bg-gray-50">
                                            <input type="text" placeholder="Degree (e.g., B.Sc. in Computer Science)" maxLength={70} value={edu.degree} onChange={e => handleEducationChange(index, 'degree', e.target.value)} className="w-full bg-white border border-gray-300 rounded-lg p-2 text-sm text-gray-800" />
                                            <input type="text" placeholder="Institution (e.g., Stanford University)" maxLength={70} value={edu.institution} onChange={e => handleEducationChange(index, 'institution', e.target.value)} className="w-full bg-white border border-gray-300 rounded-lg p-2 text-sm text-gray-800" />
                                            <input type="text" placeholder="Years (e.g., 2016 - 2020)" maxLength={70} value={edu.years} onChange={e => handleEducationChange(index, 'years', e.target.value)} className="w-full bg-white border border-gray-300 rounded-lg p-2 text-sm text-gray-800" />
                                            <button onClick={() => removeEducation(index)} className="absolute top-2 right-2 text-red-500 hover:text-red-700"><Trash2 size={16} /></button>
                                        </div>
                                    ) : (
                                        <div>
                                            <h4 className="font-semibold">{truncateText(edu.degree || 'Degree not provided', 50)}</h4>
                                            <p className="text-gray-600">{truncateText(edu.institution || 'Institution not provided', 50)}</p>
                                            <p className="text-sm text-gray-500">{truncateText(edu.years || 'Years not provided', 50)}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                            {!profileData.education.length && <p className="text-gray-500 text-sm">No education details available.</p>}
                        </div>
                    </div>

                    {/* --- REVISED: EXPERIENCE SECTION --- */}
                    <div className="bg-white border border-gray-300 rounded-xl p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold flex items-center text-black">💼 Experience</h3>
                            {isEditing && (
                                <button onClick={addExperience} className="flex items-center text-sm text-blue-500 hover:text-blue-700">
                                    <Plus size={16} className="mr-1" /> Add Experience
                                </button>
                            )}
                        </div>
                        <div className="space-y-4">
                            {profileData.experience.map((exp, index) => (
                                <div key={exp.id} className="relative border-b pb-4 last:border-b-0">
                                    {isEditing ? (
                                        <div className="space-y-2 p-3 border rounded-lg bg-gray-50">
                                            <input type="text" placeholder="Job Title" value={exp.title} maxLength={70} onChange={e => handleExperienceChange(index, 'title', e.target.value)} className="w-full bg-white border border-gray-300 rounded-lg p-2 text-sm" />
                                            <input type="text" placeholder="Company" value={exp.company} maxLength={70} onChange={e => handleExperienceChange(index, 'company', e.target.value)} className="w-full bg-white border border-gray-300 rounded-lg p-2 text-sm" />
                                            <input type="text" placeholder="Dates (e.g., 2018 - Present)" value={exp.dates} maxLength={70} onChange={e => handleExperienceChange(index, 'dates', e.target.value)} className="w-full bg-white border border-gray-300 rounded-lg p-2 text-sm" />
                                            <textarea placeholder="Description" value={exp.description} maxLength={300} onChange={e => handleExperienceChange(index, 'description', e.target.value)} className="w-full bg-white border border-gray-300 rounded-lg p-2 text-sm h-20 resize-none" />
                                            <button onClick={() => removeExperience(index)} className="absolute top-2 right-2 text-red-500 hover:text-red-700"><Trash2 size={16} /></button>
                                        </div>
                                    ) : (
                                        <div>
                                            <h4 className="font-semibold">{truncateText(exp.title || 'Job title not provided', 50)} at {truncateText(exp.company || 'Company not provided', 50)}</h4>
                                            <p className="text-sm text-gray-500 mb-1">{truncateText(exp.dates || 'Dates not provided', 50)}</p>
                                            <p className="text-gray-600">{truncateText(exp.description || 'Description not provided', 150)}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                            {!profileData.experience.length && <p className="text-gray-500 text-sm">No experience details available.</p>}
                        </div>
                    </div>


                    {/* --- REVISED: SKILLS SECTION --- */}
                    <div className="bg-white border border-gray-300 rounded-xl p-6">
                        <h3 className="text-lg font-semibold mb-4 flex items-center text-black">
                            🛠 Skills
                        </h3>
                        {isEditing ? (
                            <TagInput tags={profileData.skills} setTags={handleSetSkills} />
                        ) : (
                            <div className="flex flex-wrap gap-2">
                                {profileData.skills.length > 0 ? profileData.skills.map((skill, index) => (
                                    <span key={index} className="bg-gray-200 text-xs px-3 py-1 rounded-full font-medium">{skill}</span>
                                )) : <p className="text-gray-600">No skills listed.</p>}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Modals remain the same */}
            <ModalInput
                isOpen={isSpecialtyModalOpen}
                onClose={() => setIsSpecialtyModalOpen(false)}
                onSubmit={handleAddSpecialty}
                value={newSpecialty}
                setValue={setNewSpecialty}
                onChange={(e) => setNewSpecialty(e.target.value)}
                title="Add Specialty"
                placeholder="Enter a specialty"
            />

            {/* Language Modal */}
            <ModalInput
                isOpen={isLanguageModalOpen}
                onClose={() => setIsLanguageModalOpen(false)}
                onSubmit={handleAddLanguage}
                value={newLanguage}
                setValue={setNewLanguage}
                onChange={(e) => setNewLanguage(e.target.value)}
                title="Add Language"
                placeholder="Enter a language"
            />
        </div>
    );
};

export default ProfilePage;