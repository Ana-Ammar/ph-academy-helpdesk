import Container from "./Container";

const Navbar = () => {

    const btns = ['Home', 'Faculty', 'Students', 'Contact']
    return (
        <div className='bg-purple-100 shadow-md border-b-[0.5px] border-gray-300'>
        <Container>
            <nav className="px-8 py-4 flex justify-between items-center">
        <h1 className='md:text-xl text-sm font-bold'>PH University</h1>
       <div className='hidden md:flex items-center gap-6'>
           {
            btns.map((btn, i) => <a href="#" key={i} className="text-gray-600">{btn}</a>)
           }
          <button className='btn bg-[#9810fa] text-white'>+ New Assignment</button>
       </div>
        </nav>
        </Container>
      </div>
    );
};

export default Navbar;