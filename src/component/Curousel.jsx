

const Curousel = () => {

  var TrandingSlider = new Swiper('.tranding-slider', {
  effect: 'coverflow',
  grabCursor: true,
  centeredSlides: true,
  loop: true,
  slidesPerView: 'auto',
  coverflowEffect: {
    rotate: 0,
    stretch: 0,
    depth: 100,
    modifier: 2.5,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  }
});
  return (
    <>
 <div id="body">
    <section id="tranding">
    <div class="container">

      <h2 class="text-center section-heading">Festive Finds Just For You </h2>
    </div>
    <div class="container">
      <div class="swiper tranding-slider">
        <div class="swiper-wrapper">
    
          <div class="swiper-slide tranding-slide">
            <div class="tranding-slide-img">
              <img src="images/p1.jpg" alt="Tranding"/>
            </div>
            <div class="tranding-slide-content">
              <h1 class="food-price">₹ 99</h1>
              <div class="tranding-slide-content-bottom">
                <h2 class="food-name">
                  Lal Motichur Laddoo
                </h2>
                <h3 class="food-rating">
                  <span>4.5</span>
                  <div class="rating">
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                  </div>
                </h3>
              </div>
            </div>
          </div>
       
          <div class="swiper-slide tranding-slide">
            <div class="tranding-slide-img">
              <img src="images/p2.jpg" alt="Tranding"/>
            </div>
            <div class="tranding-slide-content">
              <h1 class="food-price">₹ 260</h1>
              <div class="tranding-slide-content-bottom">
                <h2 class="food-name">
                  Lal Royal Toast
                </h2>
                <h3 class="food-rating">
                  <span>4.5</span>
                  <div class="rating">
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                  </div>
                </h3>
              </div>
            </div>
          </div>
         
          <div class="swiper-slide tranding-slide">
            <div class="tranding-slide-img">
              <img src="images/p3.jpg" alt="Tranding"/>
            </div>
            <div class="tranding-slide-content">
              <h1 class="food-price">₹ 300</h1>
              <div class="tranding-slide-content-bottom">
                <h2 class="food-name">
                  Lal Royal Celebration
                </h2>
                <h3 class="food-rating">
                  <span>4.5</span>
                  <div class="rating">
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                  </div>
                </h3>
              </div>
            </div>
          </div>
         
          <div class="swiper-slide tranding-slide">
            <div class="tranding-slide-img">
              <img src="images/p4.jpg" alt="Tranding"/>
            </div>
            <div class="tranding-slide-content">
              <h1 class="food-price">₹ 199</h1>
              <div class="tranding-slide-content-bottom">
                <h2 class="food-name">
                  Sunfeast Dark Fantasy
                </h2>
                <h3 class="food-rating">
                  <span>4.5</span>
                  <div class="rating">
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                  </div>
                </h3>
              </div>
            </div>
          </div>
         
          <div class="swiper-slide tranding-slide">
            <div class="tranding-slide-img">
              <img src="images/p5.jpg" alt="Tranding"/>
            </div>
            <div class="tranding-slide-content">
              <h1 class="food-price">₹ 99</h1>
              <div class="tranding-slide-content-bottom">
                <h2 class="food-name">
                  Cadbury Choco Creme Oreo Bisket
                </h2>
                <h3 class="food-rating">
                  <span>4.5</span>
                  <div class="rating">
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                  </div>
                </h3>
              </div>
            </div>
          </div>
         
          <div class="swiper-slide tranding-slide">
            <div class="tranding-slide-img">
              <img src="images/p6.jpg" alt="Tranding"/>
            </div>
            <div class="tranding-slide-content">
              <h1 class="food-price">₹ 79</h1>
              <div class="tranding-slide-content-bottom">
                <h2 class="food-name">
                  Lal Mysore Pak Classic
                </h2>
                <h3 class="food-rating">
                  <span>4.5</span>
                  <div class="rating">
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                  </div>
                </h3>
              </div>
            </div>
          </div>
         
          <div class="swiper-slide tranding-slide">
            <div class="tranding-slide-img">
              <img src="images/p7.jpg" alt="Tranding"/>
            </div>
            <div class="tranding-slide-content">
              <h1 class="food-price">₹ 200</h1>
              <div class="tranding-slide-content-bottom">
                <h2 class="food-name">
                  Lal Fruit Biscuits
                </h2>
                <h3 class="food-rating">
                  <span>4.5</span>
                  <div class="rating">
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                  </div>
                </h3>
              </div>
            </div>
          </div>
          
          <div class="swiper-slide tranding-slide">
            <div class="tranding-slide-img">
              <img src="images/p8.jpg" alt="Tranding"/>
            </div>
            <div class="tranding-slide-content">
              <h1 class="food-price">₹ 88</h1>
              <div class="tranding-slide-content-bottom">
                <h2 class="food-name">
                  Lal Milk Cake
                </h2>
                <h3 class="food-rating">
                  <span>4.5</span>
                  <div class="rating">
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                  </div>
                </h3>
              </div>
            </div>
          </div>
        
          <div class="swiper-slide tranding-slide">
            <div class="tranding-slide-img">
              <img src="images/p9.jpg" alt="Tranding"/>
            </div>
            <div class="tranding-slide-content">
              <h1 class="food-price">₹ 90</h1>
              <div class="tranding-slide-content-bottom">
                <h2 class="food-name">
                  Lal Cake Toasy 150 gm
                </h2>
                <h3 class="food-rating">
                  <span>4.5</span>
                  <div class="rating">
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                  </div>
                </h3>
              </div>
            </div>
          </div>
          
          <div class="swiper-slide tranding-slide">
            <div class="tranding-slide-img">
              <img src="images/p10.jpg" alt="Tranding"/>
            </div>
            <div class="tranding-slide-content">
              <h1 class="food-price">₹ 136</h1>
              <div class="tranding-slide-content-bottom">
                <h2 class="food-name">
                  Lal Kaju Katli
                </h2>
                <h3 class="food-rating">
                  <span>4.5</span>
                  <div class="rating">
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                  </div>
                </h3>
              </div>
            </div>
          </div>
         
          <div class="swiper-slide tranding-slide">
            <div class="tranding-slide-img">
              <img src="images/p11.jpg" alt="Tranding"/>
            </div>
            <div class="tranding-slide-content">
              <h1 class="food-price">₹ 120</h1>
              <div class="tranding-slide-content-bottom">
                <h2 class="food-name">
                  Lal Kaju Pista Cookies
                </h2>
                <h3 class="food-rating">
                  <span>4.5</span>
                  <div class="rating">
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                  </div>
                </h3>
              </div>
            </div>
          </div>
         
          <div class="swiper-slide tranding-slide">
            <div class="tranding-slide-img">
              <img src="images/p12.jpg" alt="Tranding"/>
            </div>
            <div class="tranding-slide-content">
              <h1 class="food-price">₹ 120</h1>
              <div class="tranding-slide-content-bottom">
                <h2 class="food-name">
                  Lal Almond Sticks
                </h2>
                <h3 class="food-rating">
                  <span>4.5</span>
                  <div class="rating">
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                  </div>
                </h3>
              </div>
            </div>
          </div>
          
          <div class="swiper-slide tranding-slide">
            <div class="tranding-slide-img">
              <img src="images/p13.jpg" alt="Tranding"/>
            </div>
            <div class="tranding-slide-content">
              <h1 class="food-price">₹ 110</h1>
              <div class="tranding-slide-content-bottom">
                <h2 class="food-name">
                  Lal Coconut Cookies
                </h2>
                <h3 class="food-rating">
                  <span>4.5</span>
                  <div class="rating">
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                  </div>
                </h3>
              </div>
            </div>
          </div>
        
          <div class="swiper-slide tranding-slide">
            <div class="tranding-slide-img">
              <img src="images/p14.jpg" alt="Tranding"/>
            </div>
            <div class="tranding-slide-content">
              <h1 class="food-price">₹ 60</h1>
              <div class="tranding-slide-content-bottom">
                <h2 class="food-name">
                  Lal Shahi Soan Papdi
                </h2>
                <h3 class="food-rating">
                  <span>4.5</span>
                  <div class="rating">
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                  </div>
                </h3>
              </div>
            </div>
          </div>
         
          <div class="swiper-slide tranding-slide">
            <div class="tranding-slide-img">
              <img src="images/p15.png" alt="Tranding"/>
            </div>
            <div class="tranding-slide-content">
              <h1 class="food-price">₹ 150</h1>
              <div class="tranding-slide-content-bottom">
                <h2 class="food-name">
                  Lal Gulab Jamun Tin 1 Kg
                </h2>
                <h3 class="food-rating">
                  <span>4.5</span>
                  <div class="rating">
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                    <ion-icon name="star"></ion-icon>
                  </div>
                </h3>
              </div>
            </div>
          </div>
        
        </div>

        <div class="tranding-slider-control">
          <div class="swiper-button-prev slider-arrow">
            <ion-icon name="arrow-back-outline"></ion-icon>
          </div>
          <div class="swiper-button-next slider-arrow">
            <ion-icon name="arrow-forward-outline"></ion-icon>
          </div>
          <div class="swiper-pagination"></div>
        </div>

      </div>
    </div>
  </section>
  </div>

    </>
  )
}

export default Curousel