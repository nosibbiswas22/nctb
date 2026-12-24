// সব পাতার সাধারণ হেডার, ফুটার ও চ্যাট
(()=>{const sub=location.pathname.includes('/pages/'),P=sub?'':'pages/',H=sub?'../index.html':'index.html',A=(sub?'../':'')+'assets/images/';
document.body.insertAdjacentHTML('afterbegin',`<div class="top">
      <div class="wrap">
        <span>গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</span>
        <span
          ><button data-size="-1" aria-label="ফন্ট ছোট করুন">অ−</button
          ><button data-size="1" aria-label="ফন্ট বড় করুন">অ+</button
          ><button id="lang">English</button
          ><button id="theme">রং বদল</button></span
        >
      </div>
    </div>
    <header class="head">
      <div class="wrap">
        <a class="brand" href="${H}"
          ><img
            src="https://nctb.gov.bd/site-assets/images/logo.png"
            alt=""
            onerror="this.remove()"
          />জাতীয় শিক্ষাক্রম ও<br />পাঠ্যপুস্তক বোর্ড</a
        >
        <button id="menu" aria-expanded="false" aria-label="মেনু"><span></span><span></span><span></span></button>
        <nav>
          <a href="${H}"
            ><i data-lucide="house"></i>হোম</a
          ><a href="${P}books.html"><i data-lucide="book-open"></i>পাঠ্যপুস্তক</a
          ><a href="${P}curriculum.html"
            ><i data-lucide="graduation-cap"></i>শিক্ষাক্রম</a
          ><a href="${P}notices.html"><i data-lucide="bell"></i>নোটিশ</a
          ><a href="${P}about.html"><i data-lucide="landmark"></i>এনসিটিবি</a
          ><a href="${P}contact.html"><i data-lucide="phone"></i>যোগাযোগ</a>
        </nav>
      </div>
    </header>

    `);
document.querySelector('main').insertAdjacentHTML('afterend',`<footer id="contact">
      <div class="scene">
        <img class="trees" src="${A}trees.webp" alt="" /><img
          class="minar"
          src="${A}minar.webp"
          alt="শহিদ মিনার"
        />
      </div>
      <div class="wrap cols">
        <div>
          <h3>দ্রুত লিংক</h3>
          <a href="${P}books.html">পাঠ্যপুস্তক</a><a href="${P}notices.html">নোটিশ</a
          ><a href="${P}about.html">এনসিটিবি সম্পর্কে</a>
        </div>
        <div>
          <h3>জরুরি নম্বর:</h3>
          <a href="tel:333">সরকারি তথ্য ৩৩৩</a
          ><a href="tel:999">জরুরি সেবা ৯৯৯</a
          ><a href="tel:102">ফায়ার সার্ভিস ১০২</a
          ><a class="more" href="${P}emergency.html">সব জরুরি নম্বর দেখুন</a>
        </div>
        <div>
          <h3>পরিকল্পনা এবং বাস্তবায়ন</h3>
          <p>মন্ত্রিপরিষদ বিভাগ, এটুআই ও আইসিটি বিভাগ</p>
          <a href="https://mail.nctb.gov.bd">ওয়েব মেইল</a>
        </div>
      </div>
      <div class="wrap tech">
        <strong>কারিগরি সহায়তা</strong
        ><img
          src="https://nctb.gov.bd/site-assets/images/technical-support.svg"
          alt="কারিগরি সহায়তা"
        />
      </div>
      <div class="wrap copy">
        <span
          >© ২০২৬ <span>জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (এনসিটিবি)</span>।
          <span>সর্বস্বত্ব সংরক্ষিত</span></span
        ><a class="up" href="#" aria-label="ওপরে যান" title="ওপরে যান"
          ><i data-lucide="arrow-up"></i
        ></a>
      </div>
    </footer>

    <button id="fab" aria-expanded="false" aria-controls="chat">
      <img src="${A}agent-mina.webp" alt=""><span>মিনাকে জিজ্ঞেস করুন</span>
    </button>
    <div id="chat" role="dialog" aria-label="মিনা সহায়ক" hidden>
      <div class="chead">
        <span class="ava"><img src="${A}agent-mina.webp" alt="মিনা"></span>
        <div class="who">
          <strong>মিনা</strong><small>স্বয়ংক্রিয় সহায়ক</small>
        </div>
        <button id="clear" aria-label="মুছুন">
          <i data-lucide="trash-2"></i></button
        ><button id="close" aria-label="বন্ধ"><i data-lucide="x"></i></button>
      </div>
      <div id="log" aria-live="polite"></div>
      <div id="chips"></div>
      <form id="ask">
        <input
          id="msg"
          autocomplete="off"
          aria-label="মিনাকে প্রশ্ন"
          placeholder="আপনার প্রশ্ন লিখুন"
        /><button aria-label="পাঠান"><i data-lucide="send"></i></button>
      </form>
    </div>
    `);
const here=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.head nav a').forEach(a=>{if(a.getAttribute('href').split('/').pop()===here)a.setAttribute('aria-current','page')});
})();
