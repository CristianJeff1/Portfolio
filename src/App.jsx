import React from 'react';

const Portfolio = () => {
  return (
    <div className="min-h-screen p-4 md:p-10 max-w-6xl mx-auto space-y-8">
      
      {/* SECTION 1: Header & About & Experience */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Profile Card */}
        <div className="md:col-span-4 bg-white/50 backdrop-blur-md p-6 rounded-3xl shadow-lg flex flex-col items-center text-center">
          <img src="your-photo.jpg" className="w-32 h-32 rounded-full mb-4 object-cover" alt="Profile" />
          <h1 className="text-xl font-bold">Cristian Jeff M. Ludivese</h1>
          <p className="text-sm text-gray-600">BSIT Student / Aspiring Front-End Developer</p>
          <div className="flex gap-2 mt-4">
            <button className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm">View Resume</button>
            <button className="bg-gray-400 text-white px-4 py-2 rounded-lg text-sm">Send Email</button>
          </div>
        </div>

        {/* About Card */}
        <div className="md:col-span-4 bg-white/50 backdrop-blur-md p-6 rounded-3xl shadow-lg">
          <h2 className="font-bold mb-2 flex items-center gap-2"><span>ℹ️</span> About</h2>
          <p className="text-xs leading-relaxed text-gray-700">
            Hi! I'm a Bachelor of Science in Information Technology (BSIT) student...
          </p>
        </div>

        {/* Experience Card (The tall one) */}
        <div className="md:col-span-4 md:row-span-2 bg-white/50 backdrop-blur-md p-6 rounded-3xl shadow-lg overflow-y-auto">
          <h2 className="font-bold mb-4">💼 Experience</h2>
          <div className="space-y-4 text-xs">
            {/* Map through your experiences here */}
            <div>
              <span className="font-bold">2026</span>
              <p>Learning to use Unity (Game Development)</p>
            </div>
            {/* Repeat for other years... */}
          </div>
        </div>

        {/* SECTION 2: Recent Projects & Techstack */}
        <div className="md:col-span-4 bg-white/50 backdrop-blur-md p-6 rounded-3xl shadow-lg">
           <h2 className="font-bold mb-4">💬 Recent Projects</h2>
           {/* Project List */}
        </div>

        <div className="md:col-span-4 bg-white/50 backdrop-blur-md p-6 rounded-3xl shadow-lg">
           <h2 className="font-bold mb-4">📊 Techstack</h2>
           <div className="flex flex-wrap gap-2">
             {['HTML', 'CSS', 'JavaScript', 'React.js'].map(tech => (
               <span key={tech} className="bg-black text-white px-3 py-1 rounded-full text-[10px]">{tech}</span>
             ))}
           </div>
        </div>
      </div>

      {/* SECTION 3: Certifications */}
      <div className="bg-white/50 backdrop-blur-md p-8 rounded-3xl shadow-lg">
        <h2 className="font-bold mb-6">📜 Certifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-100">
            <img src="cert-image.jpg" alt="Certification" className="rounded w-full" />
          </div>
          {/* Add more certs... */}
        </div>
      </div>

    </div>
  );
};

export default Portfolio;