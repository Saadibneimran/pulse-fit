
"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { FloppyDisk } from "@gravity-ui/icons";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSaveChanges = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name").trim();
    const currentPassword = formData.get("currentPassword");
    const newPassword = formData.get("newPassword");

    if (name && name.length < 3) {
      toast.error("Name must be at least 3 characters!");
      return;
    }

    if (
      (currentPassword && !newPassword) ||
      (!currentPassword && newPassword)
    ) {
      toast.error("Enter both current and new passwords!");
      return;
    }

    if (newPassword && newPassword.length < 8) {
      toast.error("New password must be at least 8 characters!");
      return;
    }

    if (!name && !currentPassword && !newPassword) {
      toast.error("Nothing to update!");
      return;
    }

    try {
      setIsLoading(true);

      if (name) {
        const { error } = await authClient.updateUser({
          name,
        });

        if (error) {
          throw new Error(error.message || "Failed to update profile!");
        }
      }

      if (currentPassword && newPassword) {
        const { error } = await authClient.changePassword({
          currentPassword,
          newPassword,
          revokeOtherSessions: true,
        });

        if (error) {
          throw new Error(error.message || "Failed to change password!");
        }
      }

      toast.success("Changes saved successfully!");

      e.currentTarget.reset();

    } catch (error) {
      toast.error(error.message || "Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-10">

      <div className="card bg-base-100 shadow-xl border border-base-300 w-full max-w-lg">

        <div className="card-body">

          <form onSubmit={handleSaveChanges}>

            <fieldset className="fieldset">

              <legend className="fieldset-legend text-xl font-bold">
                Profile Settings
              </legend>

              <p className="text-sm text-base-content/60 mb-3">
                Update your profile information.
              </p>

              <label className="label font-medium">
                Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="John Doe"
                minLength={3}
                className="input input-bordered w-full"
              />

              <p className="text-xs text-base-content/50">
                Name must be at least 3 characters.
              </p>

            </fieldset>

            <div className="divider my-5" />

            <fieldset className="fieldset">

              <legend className="fieldset-legend text-xl font-bold">
                Change Password
              </legend>

              <p className="text-sm text-base-content/60 mb-3">
                Update your account password.
              </p>

              <label className="label font-medium">
                Current Password
              </label>

              <input
                type="password"
                name="currentPassword"
                placeholder="Enter current password"
                className="input input-bordered w-full"
              />

              <label className="label font-medium mt-3">
                New Password
              </label>

              <input
                type="password"
                name="newPassword"
                placeholder="Enter new password"
                minLength={8}
                className="input input-bordered w-full"
              />

              <p className="text-xs text-base-content/50">
                Password must be at least 8 characters.
              </p>

            </fieldset>

            <div className="mt-6">

              <button
                type="submit"
                disabled={isLoading}
                className="btn btn-primary w-full"
              >
                {isLoading ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <FloppyDisk />
                )}

                {isLoading ? "Saving..." : "Save Changes"}
              </button>

            </div>

          </form>

        </div>
      </div>
    </div>
  );
}
