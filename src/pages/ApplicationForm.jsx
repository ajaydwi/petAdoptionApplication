import { LuDog } from "react-icons/lu";
import { LuCat } from "react-icons/lu";
import { FaRegHeart } from "react-icons/fa6";
import { LuBird } from "react-icons/lu";
import { LuPawPrint } from "react-icons/lu";
import { IoFishOutline } from "react-icons/io5";
import { LuRabbit } from "react-icons/lu";
import { FiUser } from "react-icons/fi";
import { PiShootingStar } from "react-icons/pi";
import { PiStar } from "react-icons/pi";
import { GiBeveledStar } from "react-icons/gi";
import styles from "../styles/ApplicationForm.module.css";
import CustomSelect from "../customUI/customSelect";
import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { FormContext } from "../context/FormContext";

const carOptions = [
  { value: "Dog", label: "🐕 Dog" },
  { value: "Cat", label: "🐈 Cat" },
  { value: "Fish", label: "🐠 Fish" },
  { value: "Bird", label: "🐦 Bird" },
  { value: "Rabbit", label: "🐇 Rabbit" },
];

const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ApplicationForm() {
  const [fName, setFName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [petName, setPetName] = useState("");
  const [petBreed, setPetBreed] = useState("");
  const [petType, setPetType] = useState("");
  const [formValid, setFormValid] = useState(false);
  const [inputErr, setInputErr] = useState({
    fName: false,
    email: false,
    phone: false,
    petName: false,
    petBreed: false,
    petType: false,
  });
  const { setData } = useContext(FormContext);
  let navigate = useNavigate();

  function HandleSubmitForm() {
    if (
      inputErr.fName &&
      inputErr.email &&
      inputErr.phone &&
      inputErr.petName &&
      inputErr.petBreed &&
      inputErr.petType
    )
      return;

    if (fName.length > 2 && phone.length > 9 && petName.length > 2) {
      setData((pre) => [
        ...pre,
        {
          adopterName: fName,
          email: email,
          phone: phone,
          petName: petName,
          petBreed: petBreed,
          petType: petType,
        },
      ]);
      navigate("/application");
    }
  }

  const handleSelect = (value) => {
    setPetType(value);
  };

  return (
    <>
      <div className={styles.container}>
        <div className={`${styles.frontIcon} ${styles.dogIcon}`}>
          <LuDog />
        </div>
        <div className={`${styles.frontIcon} ${styles.birdIcon}`}>
          <LuBird />
        </div>
        <div className={`${styles.frontIcon} ${styles.fishIcon}`}>
          <IoFishOutline />
        </div>
        <div className={`${styles.frontIcon} ${styles.catIcon}`}>
          <LuCat />
        </div>

        <div className={`${styles.formContainer}`}>
          <form action={HandleSubmitForm}>
            <div className={`${styles.formHeader}`}>
              <h1 className={`${styles.formHeading} `}>
                <span className={`${styles.formHeadingIcon} `}>
                  <LuDog />
                </span>
                <span className={`${styles.headingText} `}>
                  Pet Adoption Form
                </span>

                <span
                  className={`${styles.formHeadingIcon} ${styles.formHeadingIconCat}`}
                >
                  <LuCat />
                  <span
                    className={`${styles.formHeadingIcon} ${styles.formHeadingIconHeart}`}
                  >
                    <FaRegHeart />
                  </span>
                </span>
              </h1>
              <p className={`${styles.headerDesc} `}>
                Find your perfect companion! Fill out this form to start your
                pet adoption journey.
              </p>
              <div className={`${styles.headerIconBox} `}>
                <span className={`${styles.formHeaderIcon} `}>
                  <IoFishOutline />
                </span>
                <span className={`${styles.formHeaderIcon} `}>
                  <LuBird />
                </span>
                <span className={`${styles.formHeaderIcon} `}>
                  <LuRabbit />
                </span>
              </div>
            </div>
            <div className={`${styles.formGroupContainer}`}>
              <div className={`${styles.formGroupBox}`}>
                <div className={`${styles.formGroupHeader}`}>
                  <span className={`${styles.formGroupHeaderIcon}`}>
                    <FiUser />
                  </span>
                  <span className={`${styles.formGroupHeaderText}`}>
                    Your Information
                  </span>
                </div>

                <div className={`${styles.formGroupInputContainer}`}>
                  <div className={`${styles.formGroup}`}>
                    <label htmlFor="name" className={`${styles.requiredLabel}`}>
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      placeholder="Enter your full name "
                      value={fName}
                      onChange={(e) => {
                        setFName(e.target.value);
                        e.target.value.length >= 3
                          ? setInputErr((pre) => ({ ...pre, fName: false }))
                          : setInputErr((pre) => ({ ...pre, fName: true }));
                      }}
                    />
                    <p className={`${styles.inputValidationErrorPara}`}>
                      {inputErr.fName
                        ? "Your name must be at least 3 character long"
                        : ""}
                    </p>
                  </div>
                  <div className={`${styles.doubleFormGroup}`}>
                    <div
                      className={`${styles.formGroup} ${styles.doubleFormGroupItem}`}
                    >
                      <label
                        htmlFor="email"
                        className={`${styles.requiredLabel}`}
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="your.email@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          regex.test(e.target.value)
                            ? setInputErr((pre) => ({ ...pre, email: false }))
                            : setInputErr((pre) => ({ ...pre, email: true }));
                        }}
                      />
                      <p className={`${styles.inputValidationErrorPara}`}>
                        {inputErr.email ? "Invalid email format" : ""}
                      </p>
                    </div>
                    <div
                      className={`${styles.formGroup} ${styles.doubleFormGroupItem}`}
                    >
                      <label
                        htmlFor="Phone"
                        className={`${styles.requiredLabel}`}
                      >
                        Phone Number
                      </label>
                      <input
                        type="text"
                        placeholder="+91-(9586514236)"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          e.target.value.length == 10
                            ? setInputErr((pre) => ({ ...pre, phone: false }))
                            : setInputErr((pre) => ({ ...pre, phone: true }));
                        }}
                      />
                      <p className={`${styles.inputValidationErrorPara}`}>
                        {inputErr.phone
                          ? "Please enter 10 digit phone number"
                          : ""}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <hr />
              <div className={`${styles.formGroupBox}`}>
                <div className={`${styles.formGroupHeader}`}>
                  <span
                    className={`${styles.formGroupHeaderIcon} ${styles.formGroupHeaderIconPaw}`}
                  >
                    <LuPawPrint />
                  </span>
                  <span className={`${styles.formGroupHeaderText}`}>
                    Pet Information
                  </span>
                </div>
                <div className={`${styles.formGroupInputContainer}`}>
                  <div className={`${styles.doubleFormGroup}`}>
                    <div
                      className={`${styles.formGroup} ${styles.doubleFormGroupItem}`}
                    >
                      <label
                        htmlFor="PetName"
                        className={`${styles.requiredLabel}`}
                      >
                        Pet Name
                      </label>
                      <input
                        id="PetName"
                        type="text"
                        placeholder="What will you name your pet"
                        value={petName}
                        onChange={(e) => {
                          setPetName(e.target.value);
                          e.target.value.length >= 3
                            ? setInputErr((pre) => ({ ...pre, petName: false }))
                            : setInputErr((pre) => ({ ...pre, petName: true }));
                        }}
                      />
                      <p className={`${styles.inputValidationErrorPara}`}>
                        {inputErr.petName
                          ? "Pet name must be at least 3 character long"
                          : ""}
                      </p>
                    </div>
                    <div
                      className={`${styles.formGroup} ${styles.doubleFormGroupItem}`}
                    >
                      <label
                        htmlFor="breed"
                        className={`${styles.requiredLabel}`}
                      >
                        Pet Breed
                      </label>
                      <input
                        id="breed"
                        type="text"
                        placeholder="e.g. Golden Retriever, Persian Cat"
                        value={petBreed}
                        onChange={(e) => {
                          setPetBreed(e.target.value);
                          e.target.value.length >= 3
                            ? setInputErr((pre) => ({ ...pre, breed: false }))
                            : setInputErr((pre) => ({ ...pre, breed: true }));
                        }}
                      />
                      <p className={`${styles.inputValidationErrorPara}`}>
                        {inputErr.breed
                          ? "Breed name must be at least 3 characters long"
                          : ""}
                      </p>
                    </div>
                  </div>
                  <div className={`${styles.formGroup}`}>
                    <label htmlFor="name" className={`${styles.requiredLabel}`}>
                      Pet Type
                    </label>

                    <CustomSelect
                      options={carOptions}
                      placeholder="Select the type of pet you'd like to adapt"
                      onChange={handleSelect}
                    />
                  </div>
                </div>
              </div>
              <hr />
              <div className={`${styles.submitForm}`}>
                <button className={`${styles.submitFormBtn}`} type="submit">
                  <span className={styles.submitFormBtnIcon}>
                    <FaRegHeart />{" "}
                  </span>
                  Submit Adoption Application
                </button>
              </div>

              <div className={`${styles.endIcon}`}>
                <PiShootingStar />
              </div>
            </div>
          </form>
        </div>
        <div className={`${styles.footer}`}>
          <div className={`${styles.footerIconBox}`}>
            <div className={`${styles.footerIcon} ${styles.footerIconHeart}`}>
              <FaRegHeart />
            </div>
            <div className={`${styles.footerIcon} ${styles.footerIconPiStar}`}>
              <PiStar />
            </div>
            <div
              className={`${styles.footerIcon} ${styles.footerIconStyledStar}`}
            >
              <GiBeveledStar />
            </div>
          </div>
          <p className={`${styles.footerMess}`}>
            Every pet deserves a loving home. Thank you for choosing adoption!
          </p>
        </div>
      </div>
    </>
  );
}
