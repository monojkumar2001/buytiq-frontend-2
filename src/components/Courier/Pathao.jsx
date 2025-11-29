import { useState, useEffect } from 'react';
import axios from 'axios';
import Select from 'react-select'; // Importing react-select

function Pathao({ userId, baseUri, onCityChange, onZoneChange, onAreaChange }) {
    const [cities, setCities] = useState([]);

    const [zones, setZones] = useState([]);
    const [areas, setAreas] = useState([]);
    const [loadingZones, setLoadingZones] = useState(false); // Loading state for zones
    const [loadingAreas, setLoadingAreas] = useState(false); // Loading state for areas

    useEffect(() => {
        const fetchCities = async () => {
            try {
                const response = await axios.get(`${baseUri}/api/get-pathao-cities/${userId}`);
                if (response.data && response.data.data) {
                    setCities(response.data.data.data); // City data
                } else {
                    console.error('No data found for cities');
                }
            } catch (error) {
                console.error('Error fetching cities:', error);
            }
        };

        fetchCities();
    }, [userId]);

    const handleCityChange = async (selectedCity) => {
        setLoadingZones(true); // Start loading zones
        setZones([]); // Clear previous zones

        try {
            const response = await axios.get(`${baseUri}/api/get-pathao-zones/${userId}/${selectedCity.value}`);
            if (response.data && response.data.data) {
                setZones(response.data.data.data); // Zone data
                onCityChange(selectedCity.value); // Pass the selected cityId to parent component
            }
        } catch (error) {
            console.error('Error fetching zones:', error);
        } finally {
            setLoadingZones(false); // Stop loading zones
        }
    };

    const handleZoneChange = async (selectedZone) => {
        setLoadingAreas(true); // Start loading areas
        setAreas([]); // Clear previous areas

        try {
            const response = await axios.get(`${baseUri}/api/get-pathao-areas/${userId}/${selectedZone.value}`);
            if (response.data && response.data.data) {
                setAreas(response.data.data.data); // Area data
                onZoneChange(selectedZone.value); // Pass the selected zoneId to parent component
            }
        } catch (error) {
            console.error('Error fetching areas:', error);
        } finally {
            setLoadingAreas(false); // Stop loading areas
        }
    };

    const handleAreaChange = (selectedArea) => {
        onAreaChange(selectedArea.value); // Pass the selected areaId to parent component
    };

    // Format data for react-select
    const cityOptions = cities.map(city => ({ value: city.city_id, label: city.city_name }));
    const zoneOptions = zones.map(zone => ({ value: zone.zone_id, label: zone.zone_name }));
    const areaOptions = areas.map(area => ({ value: area.area_id, label: area.area_name }));

    return (
        <>
            <h4>Add order in courier</h4>

            <div className="col-md-3">
                <div className="form-input-item">

                    <label>Select City <span className='text-danger'>*</span></label>
                    <Select
                        options={cityOptions}
                        onChange={handleCityChange}
                        placeholder="Select a City"
                    />
                </div>
            </div>

            <div className="col-md-3">
                <div className="form-input-item">

                    <label>Select Zone <span className='text-danger'>*</span></label>
                    <Select
                        options={zoneOptions}
                        onChange={handleZoneChange}
                        placeholder={loadingZones ? 'Loading zones...' : 'Select a Zone'}
                        isDisabled={loadingZones} // Disable select while loading
                    />
                </div>
            </div>

            <div className="col-md-3">
                <div className="form-input-item">

                    <label>Select Area <span className='text-danger'>*</span></label>
                    <Select
                        options={areaOptions}
                        onChange={handleAreaChange}
                        placeholder={loadingAreas ? 'Loading areas...' : 'Select an Area'}
                        isDisabled={loadingAreas} // Disable select while loading
                    />
                </div>
            </div>


        </>
    );
}

export default Pathao;
