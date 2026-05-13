
// const Button = ({children,type}) => {
//     if(type === "primary")
//         return(
//             <button className="bg-blue-500  text-white rounded px-5 py-2 hover:bg-blue-600">{children}</button>
//         )
//     if(type === "secondary")
//         return(
//             <button className="bg-gray-500  text-white rounded px-5 py-2 hover:bg-gray-600">{children}</button>
//         )
//     if(type === "success")
//         return(
//             <button className="bg-green-500  text-white rounded px-5 py-2 hover:bg-green-600">{children}</button>
//     )
//     if(type === "danger")
//         return(
//             <button className="bg-red-500  text-white rounded px-5 py-2 hover:bg-red-600">{children}</button>
//     )
//     if(type === "warning")
//         return(
//             <button className="bg-yellow-500  text-white rounded px-5 py-2 hover:bg-yellow-600">{children}</button>
//     )
//     if(type === "info")
//         return(
//             <button className="bg-cyan-500  text-white rounded px-5 py-2 hover:bg-cyan-600">{children}</button>
//     )
//     if(type === "dark")
//         return(
//             <button className="bg-zinc-900  text-white rounded px-5 py-2 hover:bg-zinc-800">{children}</button>
//     )
//     return(
//         <button className=" rounded border px-5 py-2">{children}</button>
//     )
// }

// export default Button

// another method of writing button components  best method through object
import 'remixicon/fonts/remixicon.css'

const ButtonModel =  {
    variants:{
        primary: "rounded px-5 py-2 bg-blue-500 text-white hover:bg-blue-600",
        secondary: "rounded px-5 py-2 bg-gray-500 text-white hover:bg-gray-600",
        success: "rounded px-5 py-2 bg-green-500 text-white hover:bg-green-600",
        danger: "rounded px-5 py-2 bg-red-500 text-white hover:bg-red-600",
        warning: "rounded px-5 py-2 bg-yellow-500 text-white hover:bg-yellow-600",
        info: "rounded px-5 py-2 bg-cyan-500 text-white hover:bg-cyan-600",
        dark: "rounded px-5 py-2 bg-zinc-900 text-white hover:bg-zinc-800",
        normal: "bg-white rounded px-5 py-2"
    }
}

const Button = ({children="Register", className="", type="primary", onClick, icon}) => {
  return (
    <div>
      <button className={`${ButtonModel.variants[type]} ${className}`} onClick={onClick}>
        { icon && <i className={`${icon} mr-1`}></i>}
        {children}</button>
    </div>
  )
}

export default Button





