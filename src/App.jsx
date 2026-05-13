// import Button from "./components/button"
// import 'remixicon/fonts/remixicon.css'


// const App = () => {
//   return (
//     <div className="flex gap-2 p-9">
//       <Button type="primary" onClick ={()=>alert()} icon="ri-chat-settings-fill">Register Now</Button>
//       <Button type="secondary" icon="ri-login-circle-line">login</Button>
//       <Button type="success">Register Now</Button>
//       <Button type="danger">Register Now</Button>
//       <Button type="warning">Register Now</Button>
//       <Button type="info">Register Now</Button>
//       <Button type="dark">Register Now</Button>
//       <Button type="normal">Register Now</Button>
//       <Button>Login</Button>
//     </div>
//   )
// }
// export default App


// for card component
// import Card from "./components/Card"
// const App = () => {
//   return (
//     <div className="grid grid-cols-4 gap-2 p-9">
//       <Card
//       title="Card title"   
//       image="https://images.pexels.com/photos/37288837/pexels-photo-37288837.jpeg">
//       Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae, aliquid quaerat dolore tenetur sed ipsum?
//       </Card>
//       <Card title="Card title">Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae, aliquid quaerat dolore tenetur sed ipsum?</Card>
//       <Card title="Card title">Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae, aliquid quaerat dolore tenetur sed ipsum?</Card>
//       <Card>Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae, aliquid quaerat dolore tenetur sed ipsum?</Card>
//     </div>
//   )
// }
// export default App  

// for drawer component 
// import { useState } from "react";
// import Button from "./components/button"
// import Drawer from "./components/Drawer"
// import Card from './components/Card'
// const App = () => {
//   const[open ,setOpen] = useState(true);
  
//   return (
//     <div className="flex flex-col">
//       <Drawer open={open} close={()=>setOpen(false)} title="your title goes here">Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum, sapiente ea error harum eum quia.</Drawer>
//       <Button onClick={()=>setOpen(!open)}>test</Button>  
//     </div>
//   )
// }

// export default App


// for form component 
import Form from "./components/form"
import Button from "./components/button"
import Input from "./components/input"

const App = () => {
  const signup =(v)=>{
   console.log(v);
  }
  return (
    <div className="h-screen w-full flex items-center justify-center">
      <Form onValue ={signup}>
        <div className="space-y-2">
        <Input name="username" placeholder="enter username"></Input>
        <Input name="mobile" type="number" placeholder="enter mobile no"></Input>
        <Input name="email" type="email" placeholder="enter email"></Input>
        <Input name="password" type="password" placeholder="enter password"></Input>
        <Button type="success" icon="ri-arrow-right-up-line"> Submit</Button>
        </div>
      </Form>
    </div>
  )
}

export default App


