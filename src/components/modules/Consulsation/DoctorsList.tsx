/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { getDoctors } from "@/src/app/(commonLayout)/consultation/_actions";
import { useQuery } from "@tanstack/react-query";

// this data is already prefetched
// we dont need to haldel loading data or waiting for data to load, we can just use the data from the server


const DoctorsList = () => {
     const { data  } = useQuery({
       queryKey: ["doctors"],
       queryFn: () => getDoctors(),
     });

     //console.log(data);

  return (
    <div>{data.data.map((doctor: any) => (
      <div key={doctor.id}>{doctor.name}</div>
    ))}</div>
    /*<div>
     Doctors List
    </div>*/
  )
}

export default DoctorsList