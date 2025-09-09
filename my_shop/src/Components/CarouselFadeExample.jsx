import Carousel from "react-bootstrap/Carousel";

function CarouselFadeExample() {
  return (
    <Carousel fade>
      <Carousel.Item>
        <img
          className="d-block w-full"
          src="https://img.freepik.com/free-vector/sparks-motion-with-blur-speed-light-effect_107791-17858.jpg?semt=ais_hybrid&w=740&q=80"
         
        />
        <Carousel.Caption>
          
        </Carousel.Caption>
      </Carousel.Item>
<div className="w-full overflow-hidden">
<Carousel.Item>
        <img
          className="d-block w-full"
          src="https://thumbs.dreamstime.com/b/captivating-gradient-wave-banner-modern-technology-design-dynamic-website-hero-section-header-elevate-your-354279062.jpg"
        
        />
        <Carousel.Caption>
          
        </Carousel.Caption>
      </Carousel.Item>

</div>
      

      <Carousel.Item>
        <img
          className="d-block w-100"
          src=""
         
        />
        <Carousel.Caption>
        
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default CarouselFadeExample;
