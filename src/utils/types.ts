export type Params = {
  params: {
    id: string
  }
}

export type MetaData = {
  title: string
  description: string
  metadataBase?: URL
  icons?: { icon: string }
  keywords?: string[]
  openGraph?: { title: string; description: string; images?: string[]; url?: string; type?: string }
  twitter?: { card: string; title: string; description: string; site: string; creator: string; images: string[] }
}

export type RootLayoutProps = {
  children: React.ReactNode
  params: { locale: string }
}

export type NewsProps = {
  id: number
  image: string
  title: string
  time: string
  source: string
  className?: string
}

export type NewsListProps = {
  title: string
  path: string
  list: NewsProps[]
}

export type StoryProps = {
  id: number
  name: string
  image: string
  page: string
  title: string
  page_id: number | null
  url: string
}

export type NewsStoryProps = {
  id: number
  name: string
  thumbnail: string
  media: [
    {
      type: string
      path: string
    }
  ]
}

export type StatusesProps = {
  stories: any[]
  slidesPerView: number
  spaceBetween: number
  storiesLoading: boolean
}

export type AdvertisementProps = {
  url?: string
  imagePath: string
  text: string
  className?: string
}

export type HeadingProps = {
  title?: string
  path?: string
}

export type NewsSectionProps = {
  title?: string
  path?: string
  news: NewsProps[]
}

export type DrawerProps = {
  children: React.ReactNode
  title: string | React.ReactNode
  onClose: () => void
  open: boolean
}

export type FieldType = {
  country?: string
  email?: string
  message?: string
  name?: string
  phone?: string
  continent?: string
}

export type CollapseSectionProps = {
  placeholder: string
  name: string
  data: any[]
}

export type PopUpProps = {
  title?: string
  description?: string
  showPopUp: boolean
  closePopUp: () => void
  height?: number
  width?: number
  url?: string
  isActive?: boolean
}

export type CouponProps = {
  id: string
  title: string
  image: string
  provider_image: string
  provider_name: string
  price: number
  price_before: number
  currency: string | null
  discount: string
  city: string
  country: string
  timer: string
  is_favourite: boolean
}

export type Packages = {
  monthly: Package[]
  yearly: Package[]
}

export type Subscription = {
  duration: string
  end_date: string
  fees: number
  id: number
  name: string
  package_id: number
  start_date: string
}
export type Subscriptions = Subscription[]

export type CouponPageProps = CouponProps & {
  images: string[]
  url: string
  description: string
  is_subscribed: boolean
  active_subscribed: boolean
  packages: Packages
  discount_url: string
  coupon_status?: number
  similar_coupons?: CouponProps[]
}

export type CouponsProps = {
  coupons: CouponProps[]
  slidesPerView: number
  spaceBetween: number
  index: number
}

export type Coupons = {
  newest: CouponProps[]
  most_sold: CouponProps[]
  most_discount: CouponProps[]
}

export type Location = { lat: number; lng: number }

type Package = {
  id: number
  name: string
  monthly_price: number
  yearly_price: number
  monthly_discount?: string
  yearly_discount: string
  free_days: number
  advantages: {
    id: number
    name: string
  }[]
}

export type ConfirmedPlace = {
  lat: number
  lng: number
  location: string | null
}

export type StepProps = {
  type?: number
  isNew?: boolean
  setIsNew?: React.Dispatch<React.SetStateAction<boolean>>
  next?: () => void
  prev?: () => void
  resend?: () => void
  email?: string
  loading?: boolean
}

export type NewsItem = {
  id: number
  title: string
  description: string
  image: string
  url: string
  video_url: string | null
  source: string
  date: string
  time: string
}

export type Coupon = {
  id: number
  coupon_number: string
  title: string
  type: "product" | "service"
  image: string
  provider_image: string
  provider_name: string
  price: number
  price_before: number
  currency: string | null
  discount: string
  city: string
  country: string
  timer: string
  is_favourite: boolean
  url: string | null
  url_name: string | null
  count: number
  avialable: number
  sold: number
  is_sold: boolean
  status: "Accepted" | "Pending"
  description: string
  has_subscription: boolean
}

export type Competition = {
  id: number
  leage: string
  match: string
  image: string
  voters: number
  home_club: string | null
  home_club_vote: number | null
  away_club: string | null
  away_club_vote: number | null
  comment_status: boolean
  voted: boolean
  formatted_date: string
  formatted_time: string
  owners: string[]
  match_status: string | null
  match_status_translate: string | null
  scores: any[]
}

export type homeData = {
  news: NewsItem[]
  coupons: Coupon[]
  competitions: Competition[]
}

export type VotingData = {
  id: number
  round_number: number
  name: string
  end_date: string
  voters: number
}[]
