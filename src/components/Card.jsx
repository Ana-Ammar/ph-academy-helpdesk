import React from "react";

const Card = ({ data, setStatus, status }) => {

    const handleClickBtn = () => {
        const clickedData = status.find(elem => elem.ticketId == data.ticketId)
        if(clickedData.status == "Pending") {
            clickedData.status = "Submitted"
        } 
        else if (clickedData.status === "Submitted") {
            clickedData.status = "Reviewed"
        }

        const othersData = status.filter(elem => elem.ticketId !== data.ticketId) 
        setStatus([clickedData, ...othersData])
    }

  return (
    <div className="shadow-md rounded-md cursor-pointer bg-slate-100 p-4" onClick={handleClickBtn}>
      <img
        className="h-[70px] w-[70px] rounded-full"
        src={data.userImg}
        alt=""
      />
      <h1 className="font-semibold text-lg">{data.requestedBy}</h1>

      <div className="flex justify-between my-2 items-center">
        <h1 className="font-bold text-2xl">{data.subject}</h1>
        <div className="flex gap-1">
          <span
            className={`badge font-medium ${
              data.priority === "Medium"
                ? "text-yellow-500  bg-yellow-100"
                : data.priority === "High"
                ? "text-red-500 bg-red-100"
                : "text-green-500 bg-green-100"
            }`}
          >{data.priority}</span>
          <span className={`badge font-medium ${
              data.status === "Submitted"
                ? "text-yellow-500  bg-yellow-100"
                : data.status === "Pending"
                ? "text-red-500 bg-red-100"
                : "text-green-500 bg-green-100"
            }`}>{data.status}</span>
        </div>
      </div>
      <p className="text-slate-700">
        User reports that the daily steak feature is not working as expected.
      </p>
    </div>
  );
};

export default Card;
