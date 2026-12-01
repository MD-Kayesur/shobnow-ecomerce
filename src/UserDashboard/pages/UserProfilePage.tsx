import { FormEvent, useEffect, useState } from "react";
import { LoaderCircle, Lock, Mail, MapPin, Plus, Save, UserCheck } from "lucide-react";
import { toast } from "sonner";
import { useChangePasswordMutation, useGetMyProfileQuery } from "@/redux/features/auth/authApi";
import { useGetSavedAddressesQuery, useSaveSavedAddressMutation } from "@/redux/features/storefront/storefrontApi";

const UserProfilePage = () => {
  const { data: profileResponse, isLoading: profileLoading, isError: profileError } = useGetMyProfileQuery();
  const { data: addressResponse, isLoading: addressesLoading, isError: addressesError } = useGetSavedAddressesQuery();
  const [changePassword, { isLoading: isChangingPassword }] = useChangePasswordMutation();
  const [saveAddress, { isLoading: isSavingAddress }] = useSaveSavedAddressMutation();
  const profile = profileResponse?.data;
  const addresses = addressResponse?.data || [];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isAddressOpen, setIsAddressOpen] = useState(false);
  const [address, setAddress] = useState({ label: "Home", recipientName: "", recipientPhone: "", addressLine: "", city: "", deliveryArea: "inside" as "inside" | "outside", isDefault: true });

  useEffect(() => {
    setName(profile?.name || "");
    setEmail(profile?.email || "");
    setPhone(profile?.phoneNumber || "");
  }, [profile]);

  useEffect(() => {
    if (!address.recipientName && profile?.name) setAddress((current) => ({ ...current, recipientName: profile.name || "", recipientPhone: profile.phoneNumber || "" }));
  }, [profile, address.recipientName]);

  const handlePasswordChange = async (event: FormEvent) => {
    event.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }
    if (newPassword.length < 8) {
      toast.error("New password must be at least 8 characters");
      return;
    }
    try {
      await changePassword({ oldPassword, newPassword }).unwrap();
      toast.success("Password updated successfully");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error: unknown) {
      const message = typeof error === "object" && error && "data" in error ? String((error as { data?: { message?: string } }).data?.message || "") : "";
      toast.error(message || "Could not update password");
    }
  };

  const handleAddressSubmit = async (event: FormEvent) => {
    event.preventDefault();
    try {
      await saveAddress(address).unwrap();
      toast.success("Address saved");
      setAddress((current) => ({ ...current, addressLine: "", city: "" }));
      setIsAddressOpen(false);
    } catch {
      toast.error("Could not save address");
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2.5">
          <UserCheck className="w-7 h-7 text-primary" /> Profile & Delivery Addresses
        </h1>
      </div>

      {profileLoading ? (
        <div className="p-8 text-center text-gray-500"><LoaderCircle className="mx-auto mb-2 h-6 w-6 animate-spin" />Loading profile...</div>
      ) : profileError ? (
        <div className="p-8 text-center text-red-600 rounded-2xl border border-red-200">Could not load profile.</div>
      ) : (
        <div className="p-6 bg-white dark:bg-[#141A24] rounded-2xl border border-gray-200/80 dark:border-gray-800">
          <h2 className="mb-4 flex items-center gap-2 border-b pb-3 font-bold"><Mail className="h-4 w-4 text-primary" /> Personal Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="text-xs font-semibold text-gray-700">Full Name<input value={name} onChange={(event) => setName(event.target.value)} className="mt-1 w-full rounded-xl border px-3.5 py-2.5" readOnly /></label>
            <label className="text-xs font-semibold text-gray-700">Email Address<input value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 w-full rounded-xl border px-3.5 py-2.5" readOnly /></label>
            <label className="text-xs font-semibold text-gray-700 sm:col-span-2">Mobile Phone<input value={phone} onChange={(event) => setPhone(event.target.value)} className="mt-1 w-full rounded-xl border px-3.5 py-2.5" readOnly /></label>
          </div>
        </div>
      )}

      <form onSubmit={handlePasswordChange} className="p-6 bg-white dark:bg-[#141A24] rounded-2xl border border-gray-200/80 dark:border-gray-800 space-y-4">
        <h2 className="flex items-center gap-2 border-b pb-3 font-bold"><Lock className="h-4 w-4 text-primary" /> Change Password</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input type="password" required value={oldPassword} onChange={(event) => setOldPassword(event.target.value)} placeholder="Current password" className="rounded-xl border px-3.5 py-2.5 text-sm" />
          <input type="password" required minLength={8} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} placeholder="New password" className="rounded-xl border px-3.5 py-2.5 text-sm" />
          <input type="password" required minLength={8} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Confirm password" className="rounded-xl border px-3.5 py-2.5 text-sm" />
        </div>
        <button type="submit" disabled={isChangingPassword} className="ml-auto flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-white disabled:opacity-60">
          {isChangingPassword ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Update Password
        </button>
      </form>

      <div className="p-6 bg-white dark:bg-[#141A24] rounded-2xl border border-gray-200/80 dark:border-gray-800 space-y-5">
        <div className="flex items-center justify-between border-b pb-3">
          <h2 className="flex items-center gap-2 font-bold"><MapPin className="h-4 w-4 text-primary" /> Saved Delivery Addresses</h2>
          <button type="button" onClick={() => setIsAddressOpen(true)} className="flex items-center gap-1 rounded-xl bg-pink-50 px-3 py-1.5 text-xs font-bold text-primary"><Plus className="h-3.5 w-3.5" /> Add</button>
        </div>
        {addressesLoading ? (
          <div className="text-center text-sm text-gray-500">Loading addresses...</div>
        ) : addressesError ? (
          <div className="text-center text-sm text-red-600">Could not load addresses.</div>
        ) : addresses.length === 0 ? (
          <p className="text-sm text-gray-500">No saved delivery addresses.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {addresses.map((addressItem) => (
              <article key={addressItem.id} className={`rounded-xl border p-4 ${addressItem.isDefault ? "border-primary bg-pink-50/30" : "border-gray-200"}`}>
                <strong className="text-xs uppercase">{addressItem.label}</strong>
                {addressItem.recipientName && <p className="mt-2 font-bold">{addressItem.recipientName}</p>}
                <p className="mt-1 text-xs text-gray-600">{addressItem.addressLine}, {addressItem.city}</p>
                {addressItem.recipientPhone && <p className="mt-1 text-xs text-gray-500">{addressItem.recipientPhone}</p>}
                {addressItem.isDefault && <span className="mt-3 block text-xs font-bold text-primary">Primary Address</span>}
              </article>
            ))}
          </div>
        )}
      </div>

      {isAddressOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form onSubmit={handleAddressSubmit} className="w-full max-w-md space-y-3 rounded-2xl bg-white p-6 text-xs">
            <h3 className="text-lg font-bold">Add Delivery Address</h3>
            <input required minLength={5} value={address.addressLine} onChange={(event) => setAddress({ ...address, addressLine: event.target.value })} placeholder="Address" className="w-full rounded-xl border px-3 py-2.5" />
            <input required minLength={2} value={address.city} onChange={(event) => setAddress({ ...address, city: event.target.value })} placeholder="City" className="w-full rounded-xl border px-3 py-2.5" />
            <input value={address.recipientName} onChange={(event) => setAddress({ ...address, recipientName: event.target.value })} placeholder="Recipient name" className="w-full rounded-xl border px-3 py-2.5" />
            <input value={address.recipientPhone} onChange={(event) => setAddress({ ...address, recipientPhone: event.target.value })} placeholder="Recipient phone" className="w-full rounded-xl border px-3 py-2.5" />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setIsAddressOpen(false)} className="rounded-xl border px-4 py-2">Cancel</button>
              <button type="submit" disabled={isSavingAddress} className="rounded-xl bg-primary px-4 py-2 font-bold text-white">{isSavingAddress ? "Saving..." : "Save Address"}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default UserProfilePage;
