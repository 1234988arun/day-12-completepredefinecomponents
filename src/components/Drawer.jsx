import 'remixicon/fonts/remixicon.css'
const Drawer = ({title, children,open, close}) => {

  return (
      <div className="w-1/3 fixed top-0  shadow h-full p-4 space-y-4" style={{
        right: open ?'0%':'-100%',
        transition:'0.3s'
      }}>
        <div className='flex justify-between items-center'>
          <h1 className="text-xl font-medium">{title}</h1>
          <i class="ri-close-circle-fill" onClick={close}></i>
        </div>
        <div>
          <p>{children}</p>
        </div>
      </div>
  )
}

export default Drawer
