export default function Footer() {
  return (
    <footer className="w-full py-24 px-8 md:px-24 bg-black border-t border-white/5 flex flex-col items-center justify-center relative z-20">
      <div className="max-w-4xl w-full text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-10 tracking-tight">Let&apos;s craft something amazing.</h2>
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <a href="mailto:mohnishwork95@gmail.com" className="flex items-center gap-3 px-6 py-3 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform duration-300">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            mohnishwork95@gmail.com
          </a>
          
          <a href="mailto:mohnishview@gmail.com" className="flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            mohnishview@gmail.com
          </a>

          <a href="https://linkedin.com/in/mohnishbrolia" target="_blank" rel="noreferrer" className="flex items-center gap-3 px-6 py-3 bg-[#0a66c2] text-white font-semibold rounded-full hover:bg-[#084e96] transition-all duration-300">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            LinkedIn
          </a>
          
          <a href="https://www.behance.net/mohnishview" target="_blank" rel="noreferrer" className="flex items-center gap-3 px-6 py-3 bg-[#1769ff] text-white font-semibold rounded-full hover:bg-[#155aeb] transition-all duration-300">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-2.804h4.813c-.046-2.488-2.257-2.925-2.443-2.925-.187 0-2.293-.197-2.37 2.925zm-10.406 5.804h-5.634v-15h5.815c3.073 0 5.251 1.543 5.251 3.782 0 1.986-1.141 3.282-2.746 3.669 1.967.43 3.281 2.062 3.281 4.101 0 2.221-2.113 3.448-5.967 3.448zm-1.734-7.112h-1.9v4.832h1.835c2.214 0 3.205-1.144 3.205-2.453 0-1.378-1.048-2.379-3.14-2.379zm-.47-5.466h-1.43v4.05h1.394c1.861 0 2.766-.964 2.766-2.06 0-1.096-.905-1.99-2.73-1.99z"/></svg>
            Behance
          </a>
        </div>
        <p className="text-gray-500 text-sm leading-8">
          📍 New Delhi, India &nbsp;|&nbsp; 📞 +91-9958212151 <br/>
          © {new Date().getFullYear()} Mohnish Brolia. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
