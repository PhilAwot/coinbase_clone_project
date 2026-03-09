import { Link } from 'react-router-dom';

export default function SignUp() {
  return (
    <div className="min-h-[80vh] flex flex-col justify-center items-center px-4 py-16">
      <div className="w-full max-w-[450px]">
        <h1 className="text-3xl font-bold text-[#0a0b0d] text-center mb-8">Create your account</h1>
        <form className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-[#0a0b0d]">First name</label>
              <input type="text" className="w-full p-4 border border-[#eceff1] rounded-xl focus:border-[#0052ff] outline-none transition" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-[#0a0b0d]">Last name</label>
              <input type="text" className="w-full p-4 border border-[#eceff1] rounded-xl focus:border-[#0052ff] outline-none transition" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-[#0a0b0d]">Email</label>
            <input type="email" placeholder="Your email address" className="w-full p-4 border border-[#eceff1] rounded-xl focus:border-[#0052ff] outline-none transition" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-[#0a0b0d]">Password</label>
            <input type="password" placeholder="Choose a secure password" className="w-full p-4 border border-[#eceff1] rounded-xl focus:border-[#0052ff] outline-none transition" />
          </div>
          
          <div className="flex items-start gap-3 py-4">
            <input type="checkbox" className="mt-1 w-5 h-5 rounded border-gray-300 text-[#0052ff] focus:ring-[#0052ff]" />
            <p className="text-sm text-[#5b616e] font-medium">
              I certify that I am 18 years of age or older, and I agree to the <Link to="#" className="text-[#0052ff]">User Agreement</Link> and <Link to="#" className="text-[#0052ff]">Privacy Policy</Link>.
            </p>
          </div>

          <button className="w-full bg-[#0052ff] text-white py-4 rounded-full font-bold text-lg hover:bg-[#004ada] transition shadow-md">
            Create account
          </button>
        </form>
        <p className="mt-8 text-center text-[#5b616e] text-sm font-medium">
          Already have an account? <Link to="/signin" className="text-[#0052ff] font-bold">Sign in</Link>
        </p>
      </div>
    </div>
  );
}