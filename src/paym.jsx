import React, { useRef, useState } from 'react'
import { paymentData } from './data.js'

export default function Paym() {
    const [filteredSchemes, setFilteredSchemes] = useState([])
    const [selectedScheme, setSelectedScheme] = useState('')
    const [selectedService, setSelectedService] = useState('')
    // const [selectedSubservice, setSelectedSubservice] = useState('')

    const inputamount = useRef();
    console.log(paymentData)
    const handlesubmit = (value) => {
        console.log(value)
        const matches = paymentData.filter((item) => item.amount == value)
         
        setFilteredSchemes(matches)
        setSelectedScheme('')
        setSelectedService('')
    }
    const subservice = paymentData.filter((item) =>  item.schemeName == selectedScheme).map((item) => item.servcies.filter((service) => service.servcieName == selectedService))  
    console.log(subservice ,"subservice")
    console.log(subservice[0],"subservice[0")
    return (
        <div>
            <div>
                <input type="number" placeholder="Enter amount" ref={inputamount} />
                <button onClick={() => handlesubmit(inputamount.current.value)}>Submit</button>
            </div>
            <div>

                {filteredSchemes.length > 0 ? (
                    <div>
                        <h5>Choose a Scheme</h5>
                        <select value={selectedScheme} onChange={(e) => setSelectedScheme(e.target.value)}>
                            <option value="">Select Scheme</option>
                            {filteredSchemes.map((scheme, index) => (
                                <option key={index} value={scheme.schemeName}>
                                    {scheme.schemeName}
                                </option>
                            ))}
                        </select>
                        <h5>choose services</h5>
                        <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)}>
                            <option value="">Select Service</option>
                            {Array.from(new Set(filteredSchemes[0].servcies.map(service => service.servcieName))).map((uniqueName, index) => (
                                <option key={index} value={uniqueName}>
                                    {uniqueName}
                                </option>
                            ))}
                        </select>
                          <h5>subservies </h5>
                         {
                            subservice[0] && subservice[0].length > 0 ? (
                                <div>
                                    {subservice[0].map((item, index) => (       
                                        <div key={index}>
                                            <button> {item.subService}</button>
                                            
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p>Please select a service to see subservices and charges.</p>
                            )
                         }
                            

                          
                    </div>



                ) : (
                    <p>Please enter an amount like 200 to see matching schemes and services.</p>
                )}

            </div>
        </div>
    )
}
