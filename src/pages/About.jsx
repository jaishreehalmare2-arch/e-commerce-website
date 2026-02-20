//import "../index.css";

// function About() {
//   return (
//     <div className="main">
//       <div className="about-page">
//         <div className="about-page-banner">About Us</div>
//       </div>
//       <br />
//       <br />
//       <br />

//       <div className="about-page-title">OUR MISSION AND VISION</div>

//       <div className="row">
//         <div className="col-3">
//           <img
//             className="about-page-image"
//             src="image/product-7.jpg"
//             width="430px"
//             height="600px"
//           />
//         </div>

//         <div className="col-9">
//           <div className="about-page-para">
//             <div className="about-heading-wrapper">
//               <div className="about-page-fancy-boxbig"></div>
//               <div className="about-page-fancy-box-small"></div>
//               <div className="about-page-para-heading"> MISSION</div>
//             </div>
//             At INA Boutique, our mission is to craft clothing that empowers
//             confidence and celebrates individuality. We believe fashion is more
//             than just style — it's a reflection of identity. Every piece we
//             design is a blend of comfort, elegance, and trend, created for
//             people who dare to express themselves boldly. We are committed to
//             sustainable practices, ethical sourcing, and delivering
//             premium-quality apparel that not only looks good but also feels
//             right. Through innovation, creativity, and customer-first thinking,
//             we strive to make fashion inclusive, exciting, and accessible to
//             all.
//             <br />
//             <br />
//             <p className="para-underline"></p>
//           </div>{" "}
//         </div>
//       </div><br/>

// <div className="row">
//   <div className="col-9">
//    <div className="about-page-para">
//     <div  className="about-heading-wrapper">
//     <div className="about-page-fancy-boxbig"></div>
//     <div className="about-page-fancy-box-small"></div>
//     <div className="about-page-para-heading">VISION</div>
//    </div>
//    Our vision is to redefine modern fashion by becoming a 
//    globally recognized clothing brand known for its authenticity, 
//    purpose, and style. We aim to inspire a new generation to 
//    dress with intention — where style meets meaning. Whether 
//    it's a casual outfit or a statement look, we want our customers 
//    to feel powerful, seen, and celebrated. We envision a world 
//    where fashion contributes to a better planet. That’s why we 
//    continuously innovate toward more sustainable solutions and 
//    responsible production. As we grow, our vision remains 
//    rooted in building a vibrant, fashion-forward community 
//    — where creativity thrives, trends are set, and self-
//    expression is limitless. 
//     <div className="para-underline"></div>


// </div>
//   </div>

//   <div className="col-3" >
//       <img  className="about-page-image2" src="image/product-5.jpg" width="400px"  height="600px"/>
//   </div>

// </div>
//     </div>
//   );
//}
//export default About;


import "../index.css";

function About() {
  return (
    <div className="about-page">

      {/* ===== ABOUT US BANNER ===== */}
      <div className="about-page-banner">
        <h1>About Us</h1>
      </div>

      {/* ===== TITLE ===== */}
      <div className="about-page-title">
        OUR MISSION AND VISION
      </div>

      {/* ===== MISSION SECTION ===== */}
      <section className="about-section">
        <img
          className="about-page-image"
          src="image/product-7.jpg"
          alt="Mission"
        />

        <div className="about-page-para">
          <div className="about-heading-wrapper">
            <div className="about-page-fancy-boxbig"></div>
            <div className="about-page-fancy-box-small"></div>
            <div className="about-page-para-heading">MISSION</div>
          </div>

          <p>
            At INA Boutique, our mission is to craft clothing that empowers confidence and celebrates individuality.
             We believe fashion is more than just style — it's a reflection of identity. Every piece we design is a
             blend of comfort, elegance, and trend, created for people who dare to express themselves boldly. 
             We are committed to sustainable practices, ethical sourcing, and delivering premium-quality apparel 
             that not only looks good but also feels right. Through innovation, creativity, and customer-first thinking,
              we strive to make fashion inclusive, exciting, and accessible to all. 
          </p>

          <p>
            We are committed to sustainable practices, ethical sourcing, and
            delivering premium-quality apparel that not only looks good but
            also feels right.
          </p>

          <div className="para-underline"></div>
        </div>
      </section>

      {/* ===== VISION SECTION ===== */}
      <section className="about-section">
        <img
          className="about-page-image"
          src="image/product-5.jpg"
          alt="Vision"
        />

        <div className="about-page-para">
          <div className="about-heading-wrapper">
            <div className="about-page-fancy-boxbig"></div>
            <div className="about-page-fancy-box-small"></div>
            <div className="about-page-para-heading">VISION</div>
          </div>

          <p>
            Our vision is to redefine modern fashion by becoming a globally recognized clothing brand known 
            for its authenticity, purpose, and style. We aim to inspire a new generation to dress with intention
             — where style meets meaning. Whether it's a casual outfit or a statement look, we want our customers 
             to feel powerful, seen, and celebrated. We envision a world where fashion contributes to a better planet. 
             That’s why we continuously innovate toward more sustainable solutions and responsible production. 
             As we grow, our vision remains rooted in building a vibrant, fashion-forward community — where creativity thrives, 
             trends are set, and self-expression is limitless. 
          </p>

          <p>
            We envision a world where fashion contributes to a better planet.
            That’s why we continuously innovate toward more sustainable
            solutions and responsible production.
          </p>

          <div className="para-underline"></div>
        </div>
      </section>

    </div>
  );
}

export default About;
