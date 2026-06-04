import { Carousel } from "antd";
import banners from "../data/slider.json";
import "../styles/Slider.css";

function Slider() {
  return (
    <Carousel autoplay autoplaySpeed={3500} effect="fade">
      {banners.map((item) => (
        <div key={item.id} className="banner">
          <img src={item.image} alt={item.title} />

          <div className="banner-content">
            <h1>{item.title}</h1>
            <p>{item.description}</p>
            <button className="watch-btn">Book Now</button>
          </div>
        </div>
      ))}
    </Carousel>
  );
}

export default Slider;
