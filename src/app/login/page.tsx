export default function Login(){
    return(
        <div>

        </div>
    )
}


// "use client";

// import { useState } from "react";

// export default function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     console.log({ email, password });
//     // Add your login API call here
//   };

//   return (
//     <main style={{ maxWidth: 400, margin: "60px auto", padding: 20 }}>
//       <h1>Login</h1>

//       <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
//         <label htmlFor="email">Email</label>
//         <input
//           id="email"
//           type="email"
//           placeholder="Enter your email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <label htmlFor="password">Password</label>
//         <input
//           id="password"
//           type="password"
//           placeholder="Enter your password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button type="submit">Login</button>
//       </form>
//     </main>
//   );
// }
