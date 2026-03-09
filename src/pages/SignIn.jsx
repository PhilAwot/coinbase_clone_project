import { Link } from 'react-router-dom';

export default function SignIn() {
  return (
    <div className="min-h-[85vh] flex flex-col justify-center items-center px-4 py-16 bg-white">
      <div className="w-full max-w-[400px]">
        <h1 className="text-2xl font-bold text-[#0a0b0d] mb-8">Sign in to Coinbase</h1>
        <form className="space-y-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-[#0a0b0d]">Email</label>
            <input 
              type="email" 
              placeholder="Your email address" 
              className="w-full p-4 border border-[#eceff1] rounded-xl focus:border-[#0052ff] outline-none transition" 
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-[#0a0b0d]">Password</label>
            <input 
              type="password" 
              placeholder="Your password" 
              className="w-full p-4 border border-[#eceff1] rounded-xl focus:border-[#0052ff] outline-none transition" 
            />
          </div>
          <div className="flex justify-between items-center py-2">
            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" className="w-4 h-4 rounded border-gray-300 text-[#0052ff] focus:ring-[#0052ff]" />
              <label htmlFor="remember" className="text-sm text-[#0a0b0d] font-medium">Keep me signed in</label>
            </div>
            <Link to="#" className="text-[#0052ff] text-sm font-bold hover:underline">Forgot password?</Link>
          </div>
          <button className="w-full bg-[#0052ff] text-white py-4 rounded-full font-bold text-lg hover:bg-[#004ada] transition shadow-md">
            Sign In
          </button>
        </form>
        <div className="mt-8 text-center border-t border-[#eceff1] pt-8">
          <p className="text-[#5b616e] text-sm font-medium mb-4">Don't have an account?</p>
          <Link to="/signup" className="block w-full border border-[#eceff1] text-[#0a0b0d] py-4 rounded-full font-bold hover:bg-[#f9f9f9] transition">
            Sign up for Coinbase
          </Link>
        </div>
      </div>
    </div>
  );
}