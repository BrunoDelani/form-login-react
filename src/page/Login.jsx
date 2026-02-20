import { Eye, EyeClosed, KeyRound, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function Login() {
    const [user, setUser] = useState("");
    const [password, setPassword] = useState("");
    const [userNone, setuserNone] = useState(false);
    const [passwordNone, setPasswordNone] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="flex flex-col justify-center items-center w-screen min-h-screen bg-emerald-700">
            <div className="min-w-125 bg-fuchsia-100 rounded-md p-5">
                <h1 className="text-center font-bold text-2xl">Faça o seu login</h1>

                <fieldset className={`flex justify-center border-2 ${userNone ? 'border-red-700' : 'border-emerald-700'} rounded-md p-2 mt-5`}>
                    <legend className="text-sm px-1 py-0 m-0">Usuário</legend>
                    <User className={`m-1 ${userNone ? 'text-red-700' : 'text-emerald-700'}`} />
                    <input type="text" placeholder="Digite seu nome de usuário" className="w-full mx-1"
                        value={user}
                        onChange={(e) => { setUser(e.target.value), setuserNone(false) }} />
                </fieldset>

                <fieldset className={`flex justify-center border-2 ${passwordNone ? 'border-red-700' : 'border-emerald-700'} rounded-md p-2 mt-5`}>
                    <legend className="text-sm px-1 py-0 m-0">Senha</legend>
                    <KeyRound className={`m-1 ${passwordNone ? 'text-red-700' : 'text-emerald-700'}`} />
                    <input type={showPassword ? "text" : "password"} placeholder="Digite sua senha" className="w-full mx-1"
                        onChange={(e) => { setPassword(e.target.value), setPasswordNone(false) }}
                        value={password} />

                    <button onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ?
                            <Eye className={`m-1 cursor-pointer ${passwordNone ? 'text-red-700' : 'text-emerald-700'}`} /> :
                            <EyeClosed className={`m-1 cursor-pointer ${passwordNone ? 'text-red-700' : 'text-emerald-700'}`} />}
                    </button>
                </fieldset>

                <button className="w-full h-15 bg-emerald-700 text-white rounded-md p-2 mt-5 hover:bg-emerald-800 transition-colors cursor-pointer active:bg-emerald-900"
                    onClick={() => {
                        if (user.trim() !== "" && password.trim() !== "") {
                            return toast.success("Login bem-sucedido!");
                        }

                        if (user.trim() === "") { setuserNone(true); setUser(""); }
                        if (password.trim() === "") { setPasswordNone(true); setPassword(""); }

                        return toast.error("Preencha todos os campos para fazer login!");
                    }}>
                    Entrar
                </button>
            </div>
        </div>
    )
}

export default Login;