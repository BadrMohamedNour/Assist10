// Components
import Image from "next/image"
import { Form, Select } from "antd"

// Icons
import chevronDown from "../../../../public/icons/chevronDown.svg"
import searchIconsS2 from "../../../../public/icons/searchIconsS2.svg"

// Types
import { AppDispatch } from "@/store/store"

// Hooks
import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"

// Thunks
import { getCountries } from "@/store/slices/countries/countriesSlice"

const SelectCountry: React.FC<{ style: { width: number } }> = ({ style }): JSX.Element => {
  const t = useTranslations("Coupons")

  const [searchValue, setSearchValue] = useState("")
  const { countries, loading } = useSelector((state: { countries: any }) => state.countries)
  const dispatch: AppDispatch = useDispatch()

  // Handle search input change
  const shearchInCountries = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value)
  }

  // Filtered countries based on search value
  const filteredCountries = countries.filter((country: any) =>
    country.name.toLowerCase().includes(searchValue.toLowerCase())
  )

  useEffect(() => {
    dispatch(getCountries())
  }, [])

  return (
    <Form.Item name="country">
      <Select
        showSearch={false}
        placeholder={t("Select country")}
        suffixIcon={<Image src={chevronDown} alt="select" />}
        options={filteredCountries.map((country: any) => ({ value: country.id, label: country.name }))}
        dropdownRender={(menu) => (
          <div className="selectCountry">
            <h6>{t("Select country")}</h6>
            <div className="searchBox flexCenter">
              <span className="flex">
                <Image src={searchIconsS2} alt={t("Search")} />
              </span>
              <input type="text" placeholder={t("Search")} onChange={shearchInCountries} className="searchInput" />
            </div>
            <div className="menu">{menu}</div>
          </div>
        )}
        dropdownStyle={style}
      />
    </Form.Item>
  )
}

export default SelectCountry
