import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate()

    // Login function
    const handleLogin = async () => {
        try {
            await signInWithEmailAndPassword(auth, email, password);
            navigate("/notes");
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="flex h-screen justify-center items-center">
            <div className="p-6 bg-white shadow rounded w-80">
                <h2 className="text-xl font-bold mb-4">Login</h2>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full mb-2 p-2 border"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full mb-2 p-2 border"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    className="w-full bg-green-500 text-white p-2 rounded"
                >
                    Login
                </button>

                <p className="mt-3 text-sm text-center">
                    Don't have an account?
                    <Link
                        to="/signup"
                        className="text-blue-500 ml-1 underline"
                    >
                        Signup
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default Login;