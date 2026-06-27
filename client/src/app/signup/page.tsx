export default function SignupPage(){
    return (
        <div className="min-h-screen flex items-center justify-center">
            <form className="w-96 p-6 border rounded-lg">
                <h1 className="text-2xl font-bold mb-4">Signup</h1>

                <input
                type="text"
                placeholder="Name"
                className="w-full border p-2 mb-3"
                />

                <input
                type="email"
                placeholder="Email"
                className="w-full border p-2 mb-3"
                />

                  <input
                type="password"
                placeholder="Password"
                className="w-full border p-2 mb-3"
                />

                <button className="w-full bg-blue-600 text-white p-2 rounded">
                    Signup
                </button>

            </form>
        </div>
    );
}