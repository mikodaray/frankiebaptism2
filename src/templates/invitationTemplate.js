import { html } from 'lit-html';

export default (prop, path) => html`
  <section id="landing">
    <h1 class="heading background-cloud">Holy Baptism<br /><span>Francine Veronica</span></h1>
  </section>
  <section id="invitation">
    <div class="content background-cloud">
      <p>I am a smiling little sunshine,<br />only a few months old,<br />and I invite you with all my heart to my christening.</p>
      <p>My godmother and godfather are baptizing me,<br />and giving me the name Francine Veronica.</p>
      <p>Come share in my joy<br />and be my cherished guests.<br /></p>
      <p>${prop},<br />please join me at my celebration!</p>
    </div>
  </section>
  <section id="program">
    <article class="card background-cloud">
      <h2 class="caption">When</h2>
      <img class="icon" src="${path}/assets/images/date.png" alt="" />
      <h3 class="description">September 12</h3>
      <p class="sub-description">2026</p>
    </article>
    <article class="card background-cloud">
      <h2 class="caption">Church</h2>
      <img class="icon" src="${path}/assets/images/baptize.png" alt="" />
      <h3 class="description">&ldquo;Christ The King Parish&rdquo;<br />Greenmeadows</h3>
      <p class="sub-description">10:30 AM</p>
    </article>
    <article class="card background-cloud">
      <h2 class="caption">Restaurant</h2>
      <img class="icon" src="${path}/assets/images/restaurant.png" alt="" />
      <h3 class="description">&ldquo;Buttery &amp; Co.&rdquo;<br />Katipunan Ave, Quezon City</h3>
      <p class="sub-description">12:30 PM</p>
    </article>
  </section>
  <section id="location">
    <img class="separator" src="${path}/assets/images/separator.png" alt="" />
    <div class="map-container background-cloud">
      <h4 class="map-name">Map to &ldquo;Christ The King Parish&rdquo; Church</h4>
      <iframe class="map" src="https://www.google.com/maps?q=Christ+The+King+Parish+Greenmeadows&output=embed" title="map" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    </div>
    <img class="separator" src="${path}/assets/images/separator.png" alt="" />
    <div class="map-container background-cloud">
      <h4 class="map-name">Map to &ldquo;Buttery &amp; Co.&rdquo; Restaurant</h4>
      <iframe class="map" src="https://www.google.com/maps?q=Buttery+%26+Co+Katipunan+Ave+Quezon+City&output=embed" title="map" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    </div>
    <img class="separator" src="${path}/assets/images/balloons.png" alt="" />
  </section>
  <footer>
    <p>We look forward to your RSVP by August 23, 2026.</p>
  </footer>
`;