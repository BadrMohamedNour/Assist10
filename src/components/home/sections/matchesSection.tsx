"use client"

// Icons
import calendar from "../../../../public/icons/calendarIcon.svg"
import chevronDown from "../../../../public/icons/chevronDown.svg"
import clockIcon from "../../../../public/icons/clockIconSmS2.svg"
import NoData from "../../../../public/icons/noSubscriptions.svg"

// Components
import Image from "next/image"
import { useEffect, useMemo, useRef, useState } from "react"
import { Collapse, DatePicker, Switch, Tabs } from "antd"
import Advertisement from "@/components/tools/advertisement/advertisement"

// Hooks
import dayjs, { Dayjs } from "dayjs"
import "dayjs/locale/ar"
import { useLocale, useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"

// Types
import { AppDispatch } from "@/store/store"

// Thunks
import { getMatches, getLives } from "@/store/slices/home/homeSlice"

const { Panel } = Collapse

const MatchesSection = () => {
  const t = useTranslations("Common")
  const locale = useLocale()
  const dispatch = useDispatch<AppDispatch>()
  const tabsRef = useRef<HTMLDivElement>(null)
  const { matches, loading } = useSelector((state: { home: any }) => state.home)

  const generateDaysRange = (selectedDate: Dayjs): Dayjs[] =>
    Array.from({ length: 21 }, (_, i) => selectedDate.subtract(10, "day").add(i, "day"))

  const [daysRange, setDaysRange] = useState<Dayjs[]>(() => generateDaysRange(dayjs()))
  const [date, setDate] = useState<string>(dayjs().format("YYYY-MM-DD"))
  const [isDateChanged, setIsDateChanged] = useState(false)
  const [isLive, setIsLive] = useState<boolean>(false)
  const [activeTab, setActiveTab] = useState<string>(() =>
    daysRange.findIndex((d) => d.isSame(dayjs(), "day")).toString()
  )

  useEffect(() => {
    const fetchData = () => {
      dispatch(isLive ? getLives({ locale }) : getMatches({ date, locale }))
    }

    fetchData()

    const intervalId = setInterval(fetchData, 60 * 1000)

    return () => clearInterval(intervalId)
  }, [isLive, date, locale, dispatch])

  useEffect(() => {
    tabsRef.current?.querySelector(".ant-tabs-tab-active")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
      inline: "center",
    })
  }, [matches, activeTab, daysRange])

  const handleTabChange = (key: string) => {
    setIsLive(false)
    setActiveTab(key)
    setDate(daysRange[parseInt(key)].format("YYYY-MM-DD"))
  }

  const handleDateChange = (_: any, dateString: string | string[]) => {
    if (!dateString || (Array.isArray(dateString) && dateString.length === 0)) {
      const today = dayjs()
      setDate(today.format("YYYY-MM-DD"))
      setIsLive(false)
      setIsDateChanged(false)

      const todayIndex = daysRange.findIndex((day) => day.isSame(today, "day"))
      if (todayIndex !== -1) {
        setActiveTab(todayIndex.toString())
      } else {
        const newDaysRange = generateDaysRange(today)
        setDaysRange(newDaysRange)
        setActiveTab(newDaysRange.findIndex((d) => d.isSame(today, "day")).toString())
      }
      return
    }

    // Ensure dateString is always a string
    const selectedDate = dayjs(Array.isArray(dateString) ? dateString[0] : dateString)
    setDate(selectedDate.format("YYYY-MM-DD"))
    setIsLive(false)
    setIsDateChanged(true)

    const selectedIndex = daysRange.findIndex((day) => day.isSame(selectedDate, "day"))
    if (selectedIndex !== -1) {
      setActiveTab(selectedIndex.toString())
    } else {
      const newDaysRange = generateDaysRange(selectedDate)
      setDaysRange(newDaysRange)
      setActiveTab(newDaysRange.findIndex((day) => day.isSame(selectedDate, "day")).toString())
    }
  }

  const handleLiveToggle = (checked: boolean) => {
    setIsLive(checked)

    if (checked) {
      const today = dayjs()
      const todayIndex = daysRange.findIndex((day) => day.isSame(today, "day"))
      if (todayIndex !== -1) {
        setActiveTab(todayIndex.toString())
      } else {
        const newDaysRange = generateDaysRange(today)
        setDaysRange(newDaysRange)
        setActiveTab(newDaysRange.findIndex((d) => d.isSame(today, "day")).toString())
      }
    } else {
      const todayIndex = daysRange.findIndex((day) => day.isSame(dayjs(), "day"))
      const today = dayjs()
      setDate(today.format("YYYY-MM-DD"))
      setActiveTab(todayIndex.toString())
      setIsDateChanged(false)
    }
  }

  const tabItems = useMemo(() => {
    return daysRange.map((day, index) => {
      let label = day.locale(locale).format("dddd D MMMM")
      if (day.isSame(dayjs(), "day")) label = isLive ? t("Live") : t("Today")
      if (day.isSame(dayjs().subtract(1, "day"), "day")) label = t("Yesterday")
      if (day.isSame(dayjs().add(1, "day"), "day")) label = t("Tomorrow")

      return {
        key: index.toString(),
        label,
        children: (
          <Collapse
            ghost
            bordered={false}
            expandIcon={() => <Image src={chevronDown} alt="" />}
            expandIconPosition="end"
          >
            {matches?.data?.map((item: any, idx: number) =>
              isLive && item?.league?.inplay?.length === 0 ? null : (
                <Panel
                  key={idx}
                  extra={isLive ? item?.league?.inplay?.length : item.today?.length}
                  header={
                    <div className="flexCenter">
                      <Image src={isLive ? item?.league?.image_path : item.image_path} alt="" height={24} width={24} />
                      <span>{isLive ? item?.league?.name : item.name}</span>
                    </div>
                  }
                >
                  {(isLive ? item?.league?.inplay : item.today)?.map((match: any) => {
                    const activePeriod = match.periods.find((p: any) => p.has_timer)
                    const getMaxScore = (participant: string) => {
                      return match.scores
                        ?.filter((item: any) => item.score.participant === participant)
                        ?.reduce((max: any, item: any) => (item.score.goals > max ? item.score.goals : max), 0)
                    }

                    const homeScore = getMaxScore("home")
                    const awayScore = getMaxScore("away")

                    return (
                      <div className="match flexBetween" key={match.id}>
                        <div className="flexCenter">
                          <span className="logo">
                            <Image
                              src={match.participants[0].image_path}
                              height={18}
                              width={18}
                              alt={match.participants[0].name}
                            />
                          </span>
                          <span>{match.participants[0].name}</span>
                        </div>
                        {match.state_id === 1 ? (
                          <div className="time">{dayjs(match.starting_at).locale(locale).format("hh:mm A")}</div>
                        ) : (
                          <div className="current">
                            <span className="goals">
                              {awayScore}:{homeScore}
                            </span>
                            {activePeriod && (
                              <div className="minutes flexCenter">
                                <span>
                                  ({activePeriod.minutes} : {activePeriod.seconds})
                                </span>
                                <Image src={clockIcon} alt="" />
                              </div>
                            )}
                          </div>
                        )}
                        <div className="flexCenter flexEnd">
                          <span>{match.participants[1].name}</span>
                          <span className="logo">
                            <Image
                              src={match.participants[1].image_path}
                              height={18}
                              width={18}
                              alt={match.participants[1].name}
                            />
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </Panel>
              )
            )}
            <Advertisement
              imagePath="/photos/adv.png"
              text="تابع البث المباشر وشارك في مسابقات الفرق المفضلة"
              className="sm less"
            />
          </Collapse>
        ),
      }
    })
  }, [daysRange, matches, isLive, locale, t])

  return (
    <div className="matches">
      <div className="filter flexCenter">
        <DatePicker
          value={isLive ? null : dayjs(date)}
          onChange={handleDateChange}
          suffixIcon={<Image src={calendar} alt="calendar" />}
          allowClear={isDateChanged}
        />
        <Switch
          checked={isLive}
          onChange={handleLiveToggle}
          checkedChildren={t("Live")}
          unCheckedChildren={t("Live")}
        />
      </div>
      <div ref={tabsRef}>
        {matches?.data?.length > 0 ? (
          <Tabs
            key={daysRange[0]?.format("YYYY-MM-DD")}
            centered
            activeKey={activeTab}
            items={tabItems}
            onChange={handleTabChange}
          />
        ) : !loading ? (
          <div className="noData">
            <div className="img">
              <Image src={NoData} height={32} width={32} alt="" />
            </div>
            <p>لا يوجد نتائج بحث</p>
          </div>
        ) : null}
      </div>
    </div>
  )
}

export default MatchesSection
