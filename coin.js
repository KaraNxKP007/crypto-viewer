import {useState,useEffect} from "react"

import { useDispatch } from "react-redux"

import { FetchData } from "./slice1"

import { useSelector } from "react-redux"

//impor the cardshow to show individual card
import Cardshow from "./cardshow"



export default function Coin(){
    let dispatch=useDispatch()

    let {data,loading,error}=useSelector((state)=>state.slice1)

    useEffect(()=>{
        dispatch(FetchData(20))
    },[])

    // if loading->true mean data fetching is happening
    if(loading==true){
        return <h1>Data fetch is happening</h1>
    }
    if(error){
        return <h1>Some Error has occured</h1>
    }
    return(
        <>
        <div className='card'>
            {
                data.map((value)=>{
                    return(
                        <div key={value.id}>
                            <Cardshow value={value}></Cardshow>
                        </div>
                    )
                })
            }
        </div>
        </>
    )
}