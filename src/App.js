import logo from "./logo.svg";
// import bs from "./bs.svg";
import "./App.css";

function App() {
  function DarkMode() {
  const app = document.querySelector(".App");
  app.classList.toggle("dark-mode");
}
  return (
    <div className="App">
      <header className=" p-3 shadow d-flex align-items-center justify-content-between">
        <h5>Company name</h5>
        <div className="span-container">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className=" d-flex align-items-center gap-4 ">
          <div className="header-ul">
            <ul className=" d-flex gap-3 m-0">
              <li>
                <a href="#">Feartures</a>
              </li>
              <li>
                <a href="#">Enterprise</a>
              </li>
              <li>
                <a href="#">Support</a>
              </li>
              <li>
                <a href="#">Pricing</a>
              </li>
            </ul>
        </div>
          <button className="btn-1 btn btn-primary">Sign up</button>
          <button onClick={DarkMode} className="btn btn-dark">
            Dark mode
          </button>
          </div>
      </header>

      <div className="text-container py-5 text-center ">
        <div className="text-container-card">
          <h1 className="h1">Pricing</h1>
          <p className="fs-5">
            Quickly build an effective pricing table for your potential
            customers with this Bootstrap example. It's built with default
            Bootstrap components and utilities with little customization.
          </p>
        </div>
      </div>
      <div className="container">
        <div className="cards d-flex justify-content-center row">
          <div class=" col-sm-12 col-md-6 col-lg-3  p-3">
            <div className="card text-center">
              <div class="card-header fs-4">Free</div>
              <div class="card-body">
                <div className="d-flex align-items-center justify-content-center gap-3">
                  <h1 class="card-title">$0</h1>
                  <span className="fs-2">/ mo</span>
                </div>
                <p className="card-text px-5">
                  10 users included 2 GB of storage Email support Help center
                  access
                </p>
                <a href="#" class="btn-1 btn btn-primary mt-3 px-5 py-2 fs-5">
                  Sign up for free
                </a>
              </div>
            </div>
          </div>
          <div class=" col-sm-12 col-md-6 col-lg-3 p-3">
            <div className="card text-center">
              <div class="card-header fs-4">Pro</div>
              <div class="card-body">
                <div className="d-flex align-items-center justify-content-center gap-3">
                  <h1 class="card-title">$15</h1>
                  <span className="fs-2">/ mo</span>
                </div>
                <p className="card-text px-5">
                  20 users included 10 GB of storage Email support Help center
                  access
                </p>
                <a href="#" class=" btn btn-primary mt-3 px-5 py-2 fs-5">
                  Get started
                </a>
              </div>
            </div>
          </div>
          <div class=" col-sm-12 col-md-12 col-lg-3 p-3">
            <div className="card text-center">
              <div class="card-header fs-4">Enterprise</div>
              <div class="card-body">
                <div className="d-flex align-items-center justify-content-center gap-3">
                  <h1 class="card-title">$29</h1>
                  <span className="fs-2">/ mo</span>
                </div>
                <p className="card-text px-5">
                  30 users included 15 GB of storage Email support Help center
                  access
                </p>
                <a href="#" class=" btn btn-primary mt-3 px-5 py-2 fs-5">
                  Contact us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer>
        <div className="ul-container ">
          <div className="row">
            <div className="col-sm-6 col-md-6 col-lg-3">
              <div>
                {" "}
                <img
                  className="bs d-block mb-3"
                  src="https://getbootstrap.com/docs/4.0/assets/brand/bootstrap-solid.svg"
                  alt=""
                />
                <span className="bs-span">© 2017-2018</span>
              </div>
            </div>

            <div className="col-sm-6 col-md-6 col-lg-3 ">
              <ul className="footer-ul">
                <h5>Features</h5>
                <li>Cool stuff</li>
                <li>Random featur</li>
                <li>Team feature</li>
                <li>Stuff for developers</li>
                <li>Another one</li>
                <li>Last time</li>
              </ul>
            </div>

            <div className="col-sm-6 col-md-6 col-lg-3 ">
              <ul className="footer-ul">
                <h5>Resourse</h5>
                <li>Resource</li>
                <li>Resource name</li>
                <li>Resource name</li>
                <li>Resource name</li>
              </ul>
            </div>

            <div className="col-sm-6 col-md-6 col-lg-3">
              <ul className="footer-ul">
                <h5>About</h5>
                <li>Team</li>
                <li>Locations</li>
                <li>Privacy</li>
                <li>Terms</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;


