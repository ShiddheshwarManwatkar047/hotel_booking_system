import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import UserContext from "../../context/UserContext";
import LoadingIndicator from "../LoadingIndicator/LoadIndicator";

interface HotelType {
  id: number;
  name: string;
  country: string;
  location: string;
  address: string;
  image: string;
}

const UserHome: React.FC = () => {
  const { user } = useContext(UserContext);
  const [hotels, setHotels] = useState<HotelType[]>([]);
  const [location, setLocation] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const history = useHistory();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);

      const response = await axios.get(
        "http://localhost:8090/hotels/getHotels",
        {
          params: {
            location: location || undefined,
            name: name || undefined,
          },
        }
      );

      setHotels(response.data || []);
    } catch (error) {
      console.error(error);
      alert("Error while fetching hotels");
    } finally {
      setIsLoading(false);
    }
  };

  const handleHotelClick = (hotelId: number, hotelName: string) => {
    if (!user) {
      history.push("/login");
    } else {
      history.push("/roomTypes", {
        hotelId,
        hotelName,
      });
    }
  };

  return (
    <>
      {isLoading && <LoadingIndicator />}

      <div className="offers_area">
        <div className="container">
          <div className="row hotel-row">
            {hotels.length > 0 ? (
              hotels.map((hotel) => (
                <div
                  key={hotel.id}
                  className="col-xl-4 col-md-4 hotel-card-view"
                  onClick={() =>
                    handleHotelClick(hotel.id, hotel.name)
                  }
                >
                  <div className="single_offers">
                    <div className="about_thumb">
                      <img
                        src={`http://localhost:8090/hotels/getImage/${hotel.image}`}
                        alt={hotel.name}
                        style={{
                          width: "100%",
                          height: "360px",
                          objectFit: "cover",
                        }}
                      />
                    </div>

                    <div className="description-section">
                      <h3>Hotel {hotel.name}</h3>

                      <ul>
                        <li>Country: {hotel.country}</li>
                        <li>Location: {hotel.location}</li>
                        <li>Address: {hotel.address}</li>
                        <li>Rating: ★★★★☆</li>
                      </ul>

                      <button
                        className="book_now"
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          history.push("/roomTypes", {
                            hotelId: hotel.id,
                            hotelName: hotel.name,
                          });
                        }}
                      >
                        View Rooms
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <i>No hotels found</i>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default UserHome;
