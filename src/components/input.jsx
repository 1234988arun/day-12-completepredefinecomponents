
const Input = ({name,placeholder, type="text"}) => {
  return (
    <div>
      <input type="text" className="border border-gray-300 rounded px-3 py-2"
        name={name} placeholder={placeholder} type={type}
      />
    </div>
  )
}

export default Input
