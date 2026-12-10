import style from "./AllCarsPage.module.css";

export function AllCarsPage() {
  return (
    <section className={style.page}>
      <div className={style.container}>
        <a href="/" className={style.backLink}>← Back to Home</a>
        <h1 className={style.title}>All Available Cars</h1>
        <p className={style.subtitle}>
          Browse 9 currently available vehicles at our Gandhipuram, Coimbatore showroom.
        </p>

        <div className={style.panel}>
          <div className={style.searchRow}>
            <input
              className={style.searchInput}
              type="text"
              placeholder="Search brand, model, fuel..."
            />
            <div className={style.sortGroup}>
              <span>Sort:</span>
              <select className={`${style.select} ${style.sortSelect}`}>
                <option>Newest First</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>

          <hr className={style.divider} />

          <div className={style.filterGrid}>
            <div className={style.field}>
              <label className={style.label}>Brand</label>
              <select className={style.select}>
                <option>All</option>
                <option>Honda</option>
                <option>Hyundai</option>
                <option>Kia</option>
                <option>Mahindra</option>
                <option>Tata</option>
                <option>Toyota</option>
              </select>
            </div>

            <div className={style.field}>
              <label className={style.label}>Model</label>
              <select className={style.select}>
                <option>All</option>
                <option>i20</option>
                <option>Elite i20</option>
                <option>Verna</option>
              </select>
            </div>

            <div className={style.field}>
              <label className={style.label}>Price Range</label>
              <select className={style.select}>
                <option>All</option>
                <option>Under 8 Lakh</option>
                <option>8-12 Lakh</option>
                <option>12-18 Lakh</option>
              </select>
            </div>

            <div className={style.field}>
              <label className={style.label}>Manufacturing Year</label>
              <select className={style.select}>
                <option>All</option>
                <option>2023</option>
                <option>2022</option>
                <option>2021</option>
                <option>2020</option>
              </select>
            </div>

            <div className={style.field}>
              <label className={style.label}>Fuel Type</label>
              <select className={style.select}>
                <option>All</option>
                <option>Petrol</option>
                <option>Diesel</option>
                <option>CNG</option>
                <option>PNG</option>
                <option>Electricity</option>
                <option>Hybrid</option>
              </select>
            </div>

            <div className={style.field}>
              <label className={style.label}>Transmission</label>
              <select className={style.select}>
                <option>All</option>
                <option>Manual</option>
                <option>Automatic</option>
              </select>
            </div>

            <div className={style.field}>
              <label className={style.label}>Kilometres Driven</label>
              <select className={style.select}>
                <option>All</option>
                <option>Under 20,000 km</option>
                <option>20,000 - 35,000 km</option>
                <option>Above 35,000 km</option>
              </select>
            </div>
          </div>

          <div className={style.actions}>
            <button className={`${style.button} ${style.submitBtn}`}>Submit</button>
            <button className={`${style.button} ${style.clearBtn}`}>Clear Filters</button>
          </div>
        </div>
      </div>
    </section>
  );
}