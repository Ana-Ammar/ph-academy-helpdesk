import Container from "./Container";

const ToggleBtn = ({toggle, setToggle}) => {
    const btns = ['All', 'Pending', 'Submitted', 'Reviewed']
    return (
   <Container>
     <div className='text-right px-8 mb-12'>
      {
        btns.map((btn, i) => <button key={i} className={`button ${i == 0 && "!rounded-l-md"} ${i === btns.length -1 && "!rounded-r-md"} ${toggle === btn && "!bg-purple-500 !text-white"}`} onClick={() => setToggle(btn)}>{btn}</button>)
      }
    </div>
   </Container> 
    );
};

export default ToggleBtn;