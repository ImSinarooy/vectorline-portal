import { ProfileView } from "@/app/profil/ProfileView";
import { currentUser } from "@/lib/mock/user";

export default function ProfilePage() {
  return <ProfileView user={currentUser} />;
}
