import React, { useState } from 'react';
import {FaHome} from 'react-icons/fa';

const LocationSelector = () => {
  // List of cities with their corresponding URLs
  const cities = [
    { name: 'Bangalore', url:'https://bangalore.Aaromittal.in/' },
    { name: 'Chennai', url: 'https://chennai.Aaromittal.in/' },
    { name: 'Delhi', url: 'https://delhi.Aaromittal.in/' },
    { name: 'Bhubaneshwar', url: 'https://bhubaneshwar.Aaromittal.in/' },
    { name: 'Kolkata', url: 'https://kolkata.Aaromittal.in/' },
    { name: 'Gurgaon', url: 'https://gurgaon.Aaromittal.in/' },
    { name: 'Ranchi', url: 'https://ranchi.Aaromittal.in/' },
    { name: 'Bhopal', url: 'https://bhopal.Aaromittal.in/' },
    { name: 'Raipur', url: 'https://raipur.Aaromittal.in/' },
    { name: 'Noida', url: 'https://noida.Aaromittal.in/' },
    { name: 'Greater Noida', url: 'https://greater-noida.Aaromittal.in/' },
    { name: 'Lucknow', url: 'https://lucknow.Aaromittal.in/' },
    { name: 'patna', url: 'https://patna.Aaromittal.in/' },
    { name: 'Jaipur', url: 'https://jaipur.Aaromittal.in/' },
    { name: 'Chandigarh', url: 'https://chandigarh.Aaromittal.in/' },
    { name: 'Vapi', url: 'https://vapi.Aaromittal.in/' },
    { name: 'Vadodara', url: 'https://vadodara.Aaromittal.in/' },
    { name: 'Mumbai', url: 'https://mumbai.Aaromittal.in/' },
    { name: 'Andheri', url: 'https://andheri.Aaromittal.in/' },
    { name: 'Dadar', url: 'https://dadar.Aaromittal.in/' },
    { name: 'Dheradun', url: 'https://dheradun.Aaromittal.in/' },
    { name: 'Gandhinagar', url: 'https://gandhinagar.Aaromittal.in/' },
    { name: 'Surat', url: 'https://surat.Aaromittal.in/' },
    { name: 'Jaislamer', url: 'https://jaislamer.Aaromittal.in/' },
    { name: 'Rajkot', url: 'https://rajkot.Aaromittal.in/' },
    { name: 'Kota', url: 'https://kota.Aaromittal.in/' },
    { name: 'Mayasore', url: 'https://mayasore.Aaromittal.in/' },
    { name: 'Thiruvnathampuram', url: 'https://thiruvnathampuram.Aaromittal.in/' },
    { name: 'Sikkim', url: 'https://sikkim.Aaromittal.in/' },
    { name: 'Guwahati', url: 'https://guwahati.Aaromittal.in/' },
    { name: 'Shimla', url: 'https://shimla.Aaromittal.in/' },
    { name: 'Amravati', url: 'https://amravati.Aaromittal.in/' },
    { name: 'Assam', url: 'https://assam.Aaromittal.in/' },
    { name: 'Varanasi', url: 'https://varanasi.Aaromittal.in/' },
    // Add more cities as needed
  ];

  // State to manage the selected location name
  const [selectedLocation, setSelectedLocation] = useState('Surat');

  // Function to handle location click
  const handleLocationClick = (url, locationName) => {
    setSelectedLocation(locationName); // Update the displayed location name
    window.location.href = url; // Redirect to the selected city's URL
  };

  return (
    <div className="bg-gray-900 p-4 border-t-0 border-b-0 border-l-0 border-r-0 border-solid border-gray-700 shadow-lg mb-2">
      <div className="container mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {/* Home Logo */}
            <FaHome className=' h-8 w-8 mr-2 text-white' />
           
            <span className="text-white">Home / {selectedLocation}</span>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <select
                className="block appearance-none w-full bg-white border border-gray-400 hover:border-gray-500 px-4 py-2 pr-8 rounded shadow leading-tight focus:outline-none focus:shadow-outline"
                onChange={(e) => {
                  const selectedCity = cities.find(city => city.name === e.target.value);
                  if (selectedCity) {
                    handleLocationClick(selectedCity.url, selectedCity.name);
                  }
                }}
              >
                <option value="">Select Location</option>
                {cities.map((city, index) => (
                  <option key={index} value={city.name}>
                    {city.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                </svg>
              </div>
            </div>
            {/*<button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              onClick={() => {
                const selectedCity = document.querySelector('select').value;
                if (selectedCity) {
                  const city = cities.find(city => city.name === selectedCity);
                  handleLocationClick(city.url, city.name);
                } else {
                  alert('Please select a city');
                }
              }}
            >
              Select location
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationSelector;