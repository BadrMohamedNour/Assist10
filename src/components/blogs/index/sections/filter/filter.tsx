import { useEffect, useState } from "react"

// Style
import style from "./styles/filter.module.scss"

// Components
import Image from "next/image"
import { Collapse, Form, Radio, RadioChangeEvent } from "antd"
import DrawerS1 from "@/components/tools/drawer/drawer"
import CollapseSection from "./sections/collapseSection"

// Icons
import chevronDown from "../../../../../../public/icons/chevronDown.svg"
import filterIcon from "../../../../../../public/icons/filterIcon.svg"
import filteredIcon from "../../../../../../public/icons/filteredIcon.svg"

// Types
import { FieldType } from "@/utils/types"
import { FormProps, CollapseProps } from "antd"
import { AppDispatch } from "@/store/store"

// Hooks
import { useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"

// Thunks
import { getFilter } from "@/store/slices/news/newsSlice"

const Filter: React.FC<{ filtered: boolean; setFiltered: React.Dispatch<React.SetStateAction<boolean>> }> = ({
  filtered,
  setFiltered,
}): JSX.Element => {
  const t = useTranslations("News")
  const [open, setOpen] = useState(false)
  const [selectedValues, setSelectedValues] = useState<{ [key: string]: string }>({})

  const { leagues, countries, teams, players, loading } = useSelector((state: { news: any }) => state.news)

  const dispatch = useDispatch<AppDispatch>()

  const showDrawer = () => setOpen(true)
  const onClose = () => setOpen(false)

  const onChange = (e: RadioChangeEvent) => {
    console.log(`radio checked:${e.target.value}`)
  }

  const onRadioChange = (name: string, value: string) => {
    setSelectedValues((prev) => ({ ...prev, [name]: value }))
  }

  // Generate Collapse Items
  const items: CollapseProps["items"] = [
    {
      key: "1",
      label: t("Leagues"),
      children: (
        <CollapseSection
          name="league"
          data={leagues}
          placeholder={t("Search in leagues")}
          onRadioChange={onRadioChange}
        />
      ),
      extra: selectedValues["league"] || "",
    },
    {
      key: "2",
      label: t("National Teams"),
      children: (
        <CollapseSection
          name="country"
          data={countries}
          placeholder={t("Search in teams")}
          onRadioChange={onRadioChange}
        />
      ),
      extra: selectedValues["country"] || "",
    },
    {
      key: "3",
      label: t("Teams"),
      children: (
        <CollapseSection name="club" data={teams} placeholder={t("Search in teams")} onRadioChange={onRadioChange} />
      ),
      extra: selectedValues["club"] || "",
    },
    {
      key: "4",
      label: t("Players"),
      children: (
        <CollapseSection name="player" data={players} placeholder={t("Search players")} onRadioChange={onRadioChange} />
      ),
      extra: selectedValues["player"] || "",
    },
  ]

  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    console.log("Success:", values)
    onClose()
    setFiltered(true)
  }

  const resetFilters = () => {
    setFiltered(false)
    setSelectedValues({})
    onClose()
  }

  useEffect(() => {
    dispatch(getFilter())
  }, [])

  return (
    <>
      <button onClick={showDrawer} className="radiusBtn">
        {filtered ? <Image src={filteredIcon} alt={t("Filter")} /> : <Image src={filterIcon} alt={t("Filter")} />}
      </button>
      <DrawerS1 title={t("Filter")} onClose={onClose} open={open}>
        <Form layout="vertical" onFinish={onFinish} autoComplete="off" className={style.newsfilterForm}>
          <div className="continent">
            <Form.Item<FieldType> label={t("Continents")} name="continent">
              <Radio.Group onChange={onChange} defaultValue="all">
                <Radio.Button value="all">{t("All")}</Radio.Button>
                <Radio.Button value="1">{t("Asia")}</Radio.Button>
                <Radio.Button value="2">{t("Africa")}</Radio.Button>
                <Radio.Button value="3">{t("Europe")}</Radio.Button>
              </Radio.Group>
            </Form.Item>
          </div>

          <Collapse
            accordion
            items={items}
            defaultActiveKey={["1"]}
            bordered={false}
            expandIconPosition="end"
            expandIcon={({ isActive }) => (
              <Image src={chevronDown} alt={t("Open")} className={isActive ? "rotate" : ""} />
            )}
          />
          <div className="actions flexBetween">
            <button>{t("Done")}</button>
            <button className="clear" onClick={resetFilters}>
              {t("Clear filter")}
            </button>
          </div>
        </Form>
      </DrawerS1>
    </>
  )
}

export default Filter
