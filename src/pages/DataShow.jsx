import styles from "../styles/DataShow.module.css";
import { FiFileText } from "react-icons/fi";
import { LuDog } from "react-icons/lu";
import { LuCat } from "react-icons/lu";
import { FaRegHeart } from "react-icons/fa6";
import { GrFormAdd } from "react-icons/gr";
import { BsDot } from "react-icons/bs";
import { useContext } from "react";
import { FormContext } from "../context/FormContext";
import { Link } from "react-router";
// import data from "../data/data";

export default function DataShow() {
  const { data } = useContext(FormContext);

  return (
    <div className={`${styles.topContainer}`}>
      <div className={`${styles.container}`}>
        <div className={`${styles.header}`}>
          <h1 className={`${styles.heading}`}>Adoption Applications</h1>
          <p className={`${styles.headingDesc}`}>
            Review and manage all pet adoption applications in one place
          </p>
        </div>
        <div className={`${styles.totalContainer}`}>
          <div className={`${styles.dataBox}`}>
            <div className={`${styles.data}`}>
              <p className={`${styles.dataHeding}`}>Total Applications</p>
              <p className={`${styles.dataNumber}`}>{data.length}</p>
            </div>
            <div className={`${styles.dataIcon}`}>
              <FiFileText />
            </div>
          </div>
          <div className={`${styles.dataBox}`}>
            <div className={`${styles.data}`}>
              <p className={`${styles.dataHeding}`}>Dog Adoptions</p>
              <p className={`${styles.dataNumber}`}>
                {data.filter((obj) => obj.petType == "Dog").length}
              </p>
            </div>
            <div className={`${styles.dataIcon} ${styles.dataIconDog}`}>
              <LuDog />
            </div>
          </div>
          <div className={`${styles.dataBox}`}>
            <div className={`${styles.data}`}>
              <p className={`${styles.dataHeding}`}>Cat Adoptions</p>
              <p className={`${styles.dataNumber}`}>
                {data.filter((obj) => obj.petType == "Cat").length}
              </p>
            </div>
            <div className={`${styles.dataIcon} ${styles.dataIconCat}`}>
              <LuCat />
            </div>
          </div>
          <div className={`${styles.dataBox}`}>
            <div className={`${styles.data}`}>
              <p className={`${styles.dataHeding}`}>Other Adoptions</p>
              <p className={`${styles.dataNumber}`}>
                {
                  data.filter(
                    (obj) => obj.petType !== "Dog" && obj.petType !== "Cat"
                  ).length
                }
              </p>
            </div>
            <div className={`${styles.dataIcon} ${styles.dataIconHeart}`}>
              <FaRegHeart />
            </div>
          </div>
        </div>
        <div className={`${styles.tableTopHeader}`}>
          <div className={`${styles.TableDataBox}`}>
            <div className={`${styles.tableHeader}`}>
              <div className={`${styles.tableHeadingBox}`}>
                <h1 className={`${styles.tableHeading}`}>
                  <span className={`${styles.tableHeadingIcon}`}>
                    <FiFileText />
                  </span>
                  Adoption Applications
                </h1>
                <p>{data.length} applications submitted</p>
              </div>
            </div>
            <div className={`${styles.headerRightBox}`}>
              <Link to="/">
                <button className={styles.headerBtn}>
                  <span className={styles.headerBtnIcon}>
                    <GrFormAdd />
                  </span>
                  Add New Application
                </button>
              </Link>
            </div>
          </div>
          {/* Table */}
          <div className={`${styles.RealTable}`}>
            <table>
              <tr>
                <th>Adopter Name</th>
                <th className={`${styles.themail}`}>Email</th>
                <th>Phone</th>
                <th>Pet Name</th>
                <th>Pet Breed</th>
                <th>Pet Type</th>
              </tr>
              {data.map((obj, index) => {
                return (
                  <tr key={index} className={`${styles.tdTr}`}>
                    <td className={`${styles.adopterName}`}>
                      {obj.adopterName}
                    </td>
                    <td>{obj.email}</td>
                    <td>{obj.phone}</td>
                    <td className={`${styles.petName}`}>{obj.petName}</td>
                    <td>{obj.petBreed}</td>
                    <td className={`${styles.petType}`}>{obj.petType}</td>
                  </tr>
                );
              })}
            </table>
          </div>
          {/* Table for low-width device */}
          {data.map((obj, index) => {
            return (
              <div className={`${styles.tabCon}`} key={index}>
                <div className={`${styles.tabDiv}`}>
                  <div className={`${styles.tabLeft}`}>
                    <div className={`${styles.tabLeftTop}`}>
                      <h4 className={`${styles.tabHeading}`}>
                        {obj.adopterName}
                      </h4>
                      <p className={`${styles.tabEmail}`}>{obj.email}</p>
                    </div>
                    <p className={`${styles.leftRowPhone}`}>{obj.phone}</p>
                    <p className={`${styles.leftRowNameBreed}`}>
                      <span className={`${styles.petName}`}>
                        {" "}
                        {obj.petName}
                      </span>
                      <span className={`${styles.dot}`}>
                        <BsDot />
                      </span>
                      <span className={`${styles.breed}`}>{obj.petBreed}</span>
                    </p>
                  </div>
                  <div className={`${styles.rightTab}`}>
                    <p> {obj.petType}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
