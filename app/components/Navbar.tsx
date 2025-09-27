// import {Link} from "react-router";
//
// const Navbar = () => {
//     return (
//         <nav className="navbar">
//             <Link to="/">
//                 <p className="text-2xl font-bold text-gradient" >AI RESUME REVIEWER</p>
//
//             </Link>
//             <div className="flex justify-center">
//                 <Link to="/upload" className="primary-button w-fit">
//                     Upload Resume
//                 </Link>
//             </div>
//
//             {/*<Link to="/upload" className="primary-button w-fit">*/}
//             {/*    Upload Resume*/}
//             {/*</Link>*/}
//         </nav>
//     )
// }
// export default Navbar


import { Link } from "react-router";

const Navbar = () => {
    return (
        <>
            <style>{`
        @keyframes slideGradient {
          0% {
            background-position: 0% 50%;
          }
          100% {
            background-position: 100% 50%;
          }
        }
      `}</style>
            <nav className="navbar flex flex-col items-center space-y-4 p-4 bg-gray-100 rounded-lg">
                <Link to="/">
                    <p
                        className="text-3xl font-extrabold bg-gradient-to-r from-green-400 via-lime-500 to-yellow-500 bg-clip-text text-transparent px-4 py-2 rounded-md shadow-md
"
                        style={{
                            backgroundSize: "200% 200%",
                            animation: "slideGradient 5s linear infinite",
                        }}
                    >
                        AI RESUME REVIEWER
                    </p>
                </Link>
                <div className="flex justify-center">
                    <Link
                        to="/upload"
                        className="primary-button w-fit !bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition duration-300 focus:outline-none focus:ring-4 focus:ring-green-300"

                    >
                        Upload Resume
                    </Link>
                </div>
            </nav>
        </>
    );
};

export default Navbar;

