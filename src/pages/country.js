import React from 'react';
function country(){
    return(
        <>
        <section class="country_section layout_padding">
    <div class="container">
      <div class="heading_container heading_center">
        <h2>Choose your destintion</h2>
        <p>Select the country that you want to visit</p>
      </div>
      <div class="row">
  <div class="col-md-4">
    <a href="https://www.france.fr/en" class="box" target="_blank">
      <img src="images/c1.jpg" />
      <div class="detail-box"><h3>France</h3></div>
    </a>
  </div>
  <div class="col-md-4">
    <a href="https://travel.gc.ca/destinations/canada" class="box" target="_blank">
      <img src="images/c2.jpg" />
      <div class="detail-box"><h3>Canada</h3></div>
    </a>
  </div>
  <div class="col-md-4">
    <a href="https://www.visittheusa.com/" class="box" target="_blank">
      <img src="images/c3.jpg" />
      <div class="detail-box"><h3>United States</h3></div>
    </a>
  </div>
  <div class="col-md-4">
    <a href="https://www.newzealand.com/int/" class="box" target="_blank">
      <img src="images/c4.jpg" />
      <div class="detail-box"><h3>New Zealand</h3></div>
    </a>
  </div>
  <div class="col-md-4">
    <a href="https://www.australia.com/en" class="box" target="_blank">
      <img src="images/c5.jpg" />
      <div class="detail-box"><h3>Australia</h3></div>
    </a>
  </div>
  <div class="col-md-4">
    <a href="https://www.spain.info/en/" class="box" target="_blank">
      <img src="images/c6.jpg" />
      <div class="detail-box"><h3>Spain</h3></div>
    </a>
  </div>
</div>
    </div>
  </section>
        </>
    );
}
export default country;