
const Form = ({children, onValue}) => {
    const getValue =(e)=>{
     e.preventDefault();
    //  onValue("hello world")
     const form = e.target;
     const inputs = form.getElementsByTagName("input");
    //  console.log(input);
    const formData ={}
    for(let input of inputs)
    {
        const key = input.name;
        const value = input.value;
     formData[key]=value;        
    }
    onValue(formData);
    }
  return (
    <form onSubmit={getValue}>
{children}
    </form>
  )
}

export default Form
