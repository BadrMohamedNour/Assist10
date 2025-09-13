import style from "./styles/profileComponent.module.scss"

// Components
import ProfileForm from "./sections/forms/profileForm"
import { useTranslations } from "next-intl"

const ProfileComponent: React.FC = (): JSX.Element => {
  const t = useTranslations("Profile")

  return (
    <main className={`${style.profileComponent} bg-gray`}>
      <div className="container">
        <section className="pageHead">
          <h1>{t("Edit Profile")}</h1>
        </section>

        <ProfileForm />
      </div>
    </main>
  )
}

export default ProfileComponent
