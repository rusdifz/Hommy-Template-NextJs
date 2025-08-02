import Fancybox from "@/components/common/Fancybox";
import Image from "next/image";

const large_img: string[] = ["1", "2", "3"];

const MediaGallery = () => {
  return (
    <div className="media-gallery-grid mb-50 mt-50 d-none d-lg-block">
      <div className="container">
        <div className="row">
          <div className="col-md-7 d-flex">
            <div className="position-relative w-100 ">
              <img
                className="media-bg  rounded-3"
                src="https://www.sewakantor-update.com/wp-content/uploads/2018/04/Gama-Tower.jpg"
                width={100}
                height={100}
                style={{
                  height: "420px",
                }}
              />

              <Fancybox
                options={{
                  Carousel: {
                    infinite: true,
                  },
                }}
              >
                <div className="img-fancy-btn fw-500 fs-16 color-dark">
                  Sell all 37 Photos
                  {large_img.map((thumb: any, index: any) => (
                    <a
                      key={index}
                      className="d-block"
                      data-fancybox="gallery9"
                      href={`/assets/images/listing/img_large_0${thumb}.jpg`}
                    ></a>
                  ))}
                </div>
              </Fancybox>
            </div>
          </div>

          <div className="col-md-5">
            <div className="">
              <Fancybox
                options={{
                  Carousel: {
                    infinite: true,
                  },
                }}
              >
                <div className="row">
                  <div className="col-6 mb-20 md-mb-20">
                    <a
                      href="/assets/images/listing/img_62.jpg"
                      className="media-bg sm rounded-3"
                      data-fancybox
                      style={{
                        backgroundImage: `url(/assets/images/listing/img_62.jpg)`,
                        height: "200px",
                      }}
                    ></a>
                  </div>
                  <div className="col-6 mb-20 md-mb-20">
                    <a
                      href="/assets/images/listing/img_63.jpg"
                      className="media-bg sm rounded-3"
                      data-fancybox
                      style={{
                        backgroundImage: `url(/assets/images/listing/img_63.jpg)`,
                        height: "200px",
                      }}
                    ></a>
                  </div>
                  <div className="col-6">
                    <a
                      href="/assets/images/listing/img_64.jpg"
                      className="media-bg sm rounded-3"
                      data-fancybox
                      style={{
                        backgroundImage: `url(/assets/images/listing/img_64.jpg)`,
                        height: "200px",
                      }}
                    ></a>
                  </div>
                  <div className="col-6">
                    <a
                      href="/assets/images/listing/img_65.jpg"
                      className="media-bg sm rounded-3"
                      data-fancybox
                      style={{
                        backgroundImage: `url(/assets/images/listing/img_65.jpg)`,
                        height: "200px",
                      }}
                    ></a>
                  </div>
                </div>
              </Fancybox>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaGallery;
