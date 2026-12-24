/* Emoji3D from Okkernoot, https://okkernoot.dev/lib/#/c/Emoji3D. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Emoji3D.css");

const HTML = `
  <div style="padding: 24px">
    <div style="display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 20px 12px">
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/glass/bell.webp"
        alt="bell"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/glass/heart.webp"
        alt="heart"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/glass/rocket.webp"
        alt="rocket"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/glass/folder.webp"
        alt="folder"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/glass/key.webp"
        alt="key"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/glass/camera.webp"
        alt="camera"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/glass/globe.webp"
        alt="globe"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/glass/shopping-basket.webp"
        alt="shopping-basket"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/realistic/bell.webp"
        alt="bell"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/realistic/heart.webp"
        alt="heart"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/realistic/rocket.webp"
        alt="rocket"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/realistic/folder.webp"
        alt="folder"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/realistic/key.webp"
        alt="key"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/realistic/camera.webp"
        alt="camera"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/realistic/globe.webp"
        alt="globe"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/realistic/shopping-basket.webp"
        alt="shopping-basket"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/glass/headphones.webp"
        alt="headphones"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/glass/car.webp"
        alt="car"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/glass/trophy.webp"
        alt="trophy"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/glass/gift.webp"
        alt="gift"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/glass/cloud.webp"
        alt="cloud"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/glass/light-bulb.webp"
        alt="light-bulb"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/glass/speech-bubble.webp"
        alt="speech-bubble"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/glass/padlock.webp"
        alt="padlock"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/realistic/headphones.webp"
        alt="headphones"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/realistic/car.webp"
        alt="car"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/realistic/trophy.webp"
        alt="trophy"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/realistic/gift.webp"
        alt="gift"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/realistic/cloud.webp"
        alt="cloud"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/realistic/light-bulb.webp"
        alt="light-bulb"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/realistic/speech-bubble.webp"
        alt="speech-bubble"
        loading="lazy"
        style="width: 100%; height: auto"
      >
      <img
        class="cf-em"
        src="https://okkernoot.dev/lib/media/emoji3d/realistic/padlock.webp"
        alt="padlock"
        loading="lazy"
        style="width: 100%; height: auto"
      >
    </div>
  </div>
`;

customElements.define("okk-emoji3-d", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Emoji3D";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
