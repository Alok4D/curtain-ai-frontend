"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Users,
  Images,
  Search,
  RefreshCw,
  ShieldCheck,
  UserCheck,
  Calendar,
  Eye,
  Ban,
  CheckCircle2,
  Trash2,
  Download,
  X,
  Columns2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";
import {
  useGetAdminUsersQuery,
  useGetAdminVisualizationsQuery,
  useUpdateUserStatusMutation,
  useDeleteUserMutation,
  useDeleteVisualizationMutation,
  type AdminUserItem,
  type AdminVisualizationItem,
} from "@/lib/feature/admin/adminApi";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type ActiveTab = "users" | "gallery";

export default function AdminUsersAndPreviewsPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("users");
  const [userSearch, setUserSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "blocked">("all");
  const [usersPage, setUsersPage] = useState(1);

  const [gallerySearch, setGallerySearch] = useState("");
  const [selectedUserFilter, setSelectedUserFilter] = useState<{
    id: string;
    name: string;
    email: string;
  } | null>(null);
  const [galleryPage, setGalleryPage] = useState(1);

  const [inspectingItem, setInspectingItem] =
    useState<AdminVisualizationItem | null>(null);
  const [deletingUser, setDeletingUser] = useState<AdminUserItem | null>(null);
  const [modalMode, setModalMode] = useState<"after" | "before" | "split">("split");
  const [splitPos, setSplitPos] = useState(50);

  const {
    data: usersRes,
    isLoading: isUsersLoading,
    isFetching: isUsersFetching,
    refetch: refetchUsers,
  } = useGetAdminUsersQuery({
    page: usersPage,
    limit: 10,
    searchTerm: userSearch.trim() || undefined,
    status: statusFilter,
  });

  const {
    data: galleryRes,
    isLoading: isGalleryLoading,
    isFetching: isGalleryFetching,
    refetch: refetchGallery,
  } = useGetAdminVisualizationsQuery({
    page: galleryPage,
    limit: 12,
    userId: selectedUserFilter?.id,
    searchTerm: gallerySearch.trim() || undefined,
  });

  const [updateUserStatus, { isLoading: isUpdatingStatus }] =
    useUpdateUserStatusMutation();
  const [deleteUser, { isLoading: isDeletingUser }] = useDeleteUserMutation();
  const [deleteVisualization, { isLoading: isDeletingViz }] =
    useDeleteVisualizationMutation();

  const users: AdminUserItem[] = usersRes?.data?.users || [];
  const usersMeta = usersRes?.data?.meta;

  const visualizations: AdminVisualizationItem[] =
    galleryRes?.data?.visualizations || [];
  const galleryMeta = galleryRes?.data?.meta;

  const getInitials = (name?: string) => {
    if (!name) return "U";
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  const formatDate = (dateString?: string | null) => {
    if (!dateString) return "Never";
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return "Recently";
    }
  };

  const handleToggleUserStatus = async (user: AdminUserItem) => {
    const nextStatus = user.status === "blocked" ? "active" : "blocked";
    try {
      const res = await updateUserStatus({
        id: user._id,
        status: nextStatus,
      }).unwrap();
      toast.success(res.message || `User ${nextStatus}.`);
    } catch (err: unknown) {
      const apiErr = err as { data?: { message?: string }; message?: string };
      toast.error(
        apiErr?.data?.message || apiErr?.message || "Failed to update user status",
      );
    }
  };

  const handleInspectUserImages = (user: AdminUserItem) => {
    setSelectedUserFilter({
      id: user._id,
      name: user.name,
      email: user.email,
    });
    setGalleryPage(1);
    setActiveTab("gallery");
  };

  const handleDeleteUser = async () => {
    if (!deletingUser) return;
    try {
      const res = await deleteUser(deletingUser._id).unwrap();
      toast.success(res.message || "User deleted successfully!");
      if (selectedUserFilter?.id === deletingUser._id) {
        setSelectedUserFilter(null);
      }
      setDeletingUser(null);
    } catch (err: unknown) {
      const apiErr = err as { data?: { message?: string }; message?: string };
      toast.error(
        apiErr?.data?.message || apiErr?.message || "Failed to delete user",
      );
    }
  };

  const handleDeleteVisualization = async (id: string) => {
    try {
      await deleteVisualization(id).unwrap();
      toast.success("Visualization deleted.");
      if (inspectingItem?._id === id) setInspectingItem(null);
    } catch (err: unknown) {
      const apiErr = err as { data?: { message?: string }; message?: string };
      toast.error(
        apiErr?.data?.message || apiErr?.message || "Failed to delete image",
      );
    }
  };

  const handleDownload = async (url: string, curtainName?: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const objUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objUrl;
      link.download = `${(curtainName || "curtain-preview").replace(/\s+/g, "-").toLowerCase()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(objUrl);
    } catch {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const handleRefresh = () => {
    refetchUsers();
    refetchGallery();
  };

  return (
    <div className="space-y-6 font-nunito text-[#2D312E]">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#004642] tracking-tight">
            Users &amp; Generated Images
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Monitor registered studio accounts and inspect every AI curtain
            preview generated by users.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={isUsersFetching || isGalleryFetching}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-xs font-semibold text-gray-700 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${
              isUsersFetching || isGalleryFetching
                ? "animate-spin text-[#004642]"
                : ""
            }`}
          />
          <span>Sync Data</span>
        </button>
      </div>

      {/* Primary View Switch Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("users")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "users"
                ? "bg-[#004642] text-white"
                : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Registered Users</span>
            {usersMeta && (
              <span
                className={`px-1.5 py-0.5 rounded text-[11px] font-bold ${
                  activeTab === "users"
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {usersMeta.total}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("gallery")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "gallery"
                ? "bg-[#004642] text-white"
                : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <Images className="w-4 h-4" />
            <span>User Generated Images</span>
            {galleryMeta && (
              <span
                className={`px-1.5 py-0.5 rounded text-[11px] font-bold ${
                  activeTab === "gallery"
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {galleryMeta.total}
              </span>
            )}
          </button>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={activeTab === "users" ? userSearch : gallerySearch}
            onChange={(e) => {
              if (activeTab === "users") {
                setUserSearch(e.target.value);
                setUsersPage(1);
              } else {
                setGallerySearch(e.target.value);
                setGalleryPage(1);
              }
            }}
            placeholder={
              activeTab === "users"
                ? "Search user name, email, phone..."
                : "Search by user, email, or fabric..."
            }
            className="w-full h-10 pl-9 pr-8 text-xs sm:text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#004642]"
          />
          {((activeTab === "users" && userSearch) ||
            (activeTab === "gallery" && gallerySearch)) && (
            <button
              type="button"
              onClick={() => {
                if (activeTab === "users") {
                  setUserSearch("");
                  setUsersPage(1);
                } else {
                  setGallerySearch("");
                  setGalleryPage(1);
                }
              }}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* TAB 1: REGISTERED USERS TABLE */}
      {activeTab === "users" && (
        <div className="space-y-4">
          {/* Status Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {(["all", "active", "blocked"] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => {
                  setStatusFilter(status);
                  setUsersPage(1);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors cursor-pointer ${
                  statusFilter === status
                    ? "bg-[#004642] text-white"
                    : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {status === "all" ? "All Statuses" : status}
              </button>
            ))}
          </div>

          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            {isUsersLoading ? (
              <div className="p-10 text-center text-sm text-gray-500">
                Loading users...
              </div>
            ) : users.length === 0 ? (
              <div className="p-12 text-center text-gray-400">
                <Users className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm font-semibold text-gray-600">
                  No users found
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Try clearing filters or search keywords.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-gray-50/80 border-b border-gray-200">
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="px-5 py-3 text-xs font-bold text-gray-600 uppercase">
                        User
                      </TableHead>
                      <TableHead className="px-5 py-3 text-xs font-bold text-gray-600 uppercase">
                        Contact &amp; Login
                      </TableHead>
                      <TableHead className="px-5 py-3 text-xs font-bold text-gray-600 uppercase">
                        Role
                      </TableHead>
                      <TableHead className="px-5 py-3 text-xs font-bold text-gray-600 uppercase">
                        Generated Images
                      </TableHead>
                      <TableHead className="px-5 py-3 text-xs font-bold text-gray-600 uppercase">
                        Status
                      </TableHead>
                      <TableHead className="px-5 py-3 text-xs font-bold text-gray-600 uppercase">
                        Joined
                      </TableHead>
                      <TableHead className="px-5 py-3 text-xs font-bold text-gray-600 uppercase text-right">
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className="divide-y divide-gray-100">
                    {users.map((u) => {
                      const isAdmin = u.role === "admin";
                      return (
                        <TableRow key={u._id} className="hover:bg-gray-50/60">
                          <TableCell className="px-5 py-3.5">
                            <div className="flex items-center gap-3">
                              {u.avatarUrl ? (
                                <Image
                                  src={u.avatarUrl}
                                  alt={u.name}
                                  width={34}
                                  height={34}
                                  unoptimized
                                  referrerPolicy="no-referrer"
                                  className="w-8.5 h-8.5 rounded-full object-cover border border-gray-200 shrink-0"
                                />
                              ) : (
                                <div className="w-8.5 h-8.5 rounded-full bg-[#004642]/10 text-[#004642] font-bold text-xs flex items-center justify-center shrink-0">
                                  {getInitials(u.name)}
                                </div>
                              )}
                              <div>
                                <p className="font-semibold text-sm text-gray-900">
                                  {u.name}
                                </p>
                                {u.location && (
                                  <p className="text-[11px] text-gray-400">
                                    {u.location}
                                  </p>
                                )}
                              </div>
                            </div>
                          </TableCell>

                          <TableCell className="px-5 py-3.5">
                            <p className="text-xs font-medium text-gray-800">
                              {u.email}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">
                                {u.authProvider === "google" ? "Google" : "Email"}
                              </span>
                              {u.phone && (
                                <span className="text-[11px] text-gray-400">
                                  {u.phone}
                                </span>
                              )}
                            </div>
                          </TableCell>

                          <TableCell className="px-5 py-3.5">
                            <span
                              className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                                isAdmin
                                  ? "bg-[#004642]/10 text-[#004642]"
                                  : "bg-blue-50 text-blue-700"
                              }`}
                            >
                              {isAdmin ? (
                                <ShieldCheck className="w-3 h-3" />
                              ) : (
                                <UserCheck className="w-3 h-3" />
                              )}
                              <span>{isAdmin ? "Admin" : "User"}</span>
                            </span>
                          </TableCell>

                          <TableCell className="px-5 py-3.5">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#004642] bg-[#004642]/10 px-2.5 py-1 rounded-md">
                              <Images className="w-3.5 h-3.5" />
                              {u.generatedCount}
                            </span>
                            {u.lastGeneratedAt && (
                              <p className="text-[10px] text-gray-400 mt-1">
                                Last: {formatDate(u.lastGeneratedAt)}
                              </p>
                            )}
                          </TableCell>

                          <TableCell className="px-5 py-3.5">
                            <span
                              className={`inline-flex items-center text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                                u.status === "blocked"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-emerald-100 text-emerald-800"
                              }`}
                            >
                              {u.status === "blocked" ? "Blocked" : "Active"}
                            </span>
                          </TableCell>

                          <TableCell className="px-5 py-3.5 text-xs text-gray-500">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-gray-400" />
                              <span>{formatDate(u.createdAt)}</span>
                            </div>
                          </TableCell>

                          <TableCell className="px-5 py-3.5 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleInspectUserImages(u)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-gray-200 bg-white hover:border-[#004642] text-xs font-semibold text-gray-700 hover:text-[#004642] transition-colors cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>View Images</span>
                              </button>

                              {!isAdmin && (
                                <>
                                  <button
                                    type="button"
                                    disabled={isUpdatingStatus}
                                    onClick={() => handleToggleUserStatus(u)}
                                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
                                      u.status === "blocked"
                                        ? "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                        : "border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                                    }`}
                                  >
                                    {u.status === "blocked" ? (
                                      <>
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                        <span>Unblock</span>
                                      </>
                                    ) : (
                                      <>
                                        <Ban className="w-3.5 h-3.5" />
                                        <span>Block</span>
                                      </>
                                    )}
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => setDeletingUser(u)}
                                    aria-label={`Delete ${u.name}`}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-red-200 bg-red-50 hover:bg-red-100 text-xs font-semibold text-red-700 transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    <span>Delete</span>
                                  </button>
                                </>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>

          {usersMeta && usersMeta.totalPages > 1 && (
            <div className="flex items-center justify-between text-xs text-gray-600 pt-1">
              <span>
                Page {usersMeta.page} of {usersMeta.totalPages} ({usersMeta.total}{" "}
                users)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={usersPage <= 1}
                  onClick={() => setUsersPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-gray-200 bg-white disabled:opacity-50 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  disabled={usersPage >= usersMeta.totalPages}
                  onClick={() =>
                    setUsersPage((p) => Math.min(usersMeta.totalPages, p + 1))
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-gray-200 bg-white disabled:opacity-50 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: ALL USER-GENERATED IMAGES GALLERY */}
      {activeTab === "gallery" && (
        <div className="space-y-4">
          {selectedUserFilter && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#004642]/20 bg-[#004642]/5 px-4 py-2.5">
              <p className="text-xs sm:text-sm text-[#004642]">
                Showing images generated by{" "}
                <span className="font-bold">{selectedUserFilter.name}</span> (
                {selectedUserFilter.email})
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedUserFilter(null);
                  setGalleryPage(1);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Show all users</span>
              </button>
            </div>
          )}

          {isGalleryLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <div
                  key={n}
                  className="rounded-xl border border-gray-200 bg-white overflow-hidden animate-pulse"
                >
                  <div className="aspect-[4/3] bg-gray-200" />
                  <div className="p-3.5 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-2/3" />
                    <div className="h-3 bg-gray-100 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : visualizations.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-xl p-12 text-center text-gray-400">
              <Images className="w-9 h-9 mx-auto mb-2 text-gray-300" />
              <p className="text-sm font-semibold text-gray-600">
                No generated images found
              </p>
              <p className="text-xs text-gray-400 mt-1">
                AI room visualizations generated by users will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {visualizations.map((item) => {
                const creatorName = item.userId?.name || "Unknown User";
                const creatorEmail = item.userId?.email || "No linked account";
                return (
                  <div
                    key={item._id}
                    className="rounded-xl border border-gray-200 bg-white overflow-hidden flex flex-col"
                  >
                    {/* Generated Image Preview */}
                    <button
                      type="button"
                      onClick={() => {
                        setInspectingItem(item);
                        setModalMode("split");
                        setSplitPos(50);
                      }}
                      className="relative aspect-[4/3] w-full bg-gray-100 overflow-hidden group cursor-pointer block"
                    >
                      <Image
                        src={item.generatedImageUrl}
                        alt={item.curtainName || "Generated room"}
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-200"
                      />
                      <span className="absolute top-2.5 right-2.5 px-2 py-1 rounded bg-black/65 text-white text-[11px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1">
                        <Columns2 className="w-3 h-3" />
                        Inspect
                      </span>
                    </button>

                    {/* Card Details */}
                    <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-bold text-gray-900 truncate">
                            {item.curtainName || "Custom Curtain"}
                          </h3>
                          <span className="text-[10px] text-gray-400 shrink-0">
                            {formatDate(item.createdAt)}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-500 mt-0.5 truncate">
                          {item.headerStyle || "Wave Header"} •{" "}
                          {item.drapeLength || "Floor-skimming"}
                        </p>

                        {/* Creator Row */}
                        <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center gap-2">
                          {item.userId?.avatarUrl ? (
                            <Image
                              src={item.userId.avatarUrl}
                              alt={creatorName}
                              width={24}
                              height={24}
                              unoptimized
                              referrerPolicy="no-referrer"
                              className="w-6 h-6 rounded-full object-cover shrink-0"
                            />
                          ) : (
                            <div className="w-6 h-6 rounded-full bg-[#004642]/10 text-[#004642] text-[10px] font-bold flex items-center justify-center shrink-0">
                              {getInitials(creatorName)}
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-gray-800 truncate">
                              {creatorName}
                            </p>
                            <p className="text-[10px] text-gray-400 truncate">
                              {creatorEmail}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setInspectingItem(item);
                            setModalMode("split");
                            setSplitPos(50);
                          }}
                          className="flex-1 h-8 rounded-md border border-gray-200 hover:border-[#004642] text-xs font-semibold text-gray-700 hover:text-[#004642] flex items-center justify-center gap-1 cursor-pointer transition-colors"
                        >
                          <Columns2 className="w-3.5 h-3.5" />
                          <span>Compare</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleDownload(
                              item.generatedImageUrl,
                              item.curtainName,
                            )
                          }
                          aria-label="Download generated image"
                          className="w-8 h-8 rounded-md border border-gray-200 hover:border-[#004642] text-gray-600 hover:text-[#004642] flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={isDeletingViz}
                          onClick={() => handleDeleteVisualization(item._id)}
                          aria-label="Delete visualization"
                          className="w-8 h-8 rounded-md border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center cursor-pointer transition-colors disabled:opacity-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {galleryMeta && galleryMeta.totalPages > 1 && (
            <div className="flex items-center justify-between text-xs text-gray-600 pt-2">
              <span>
                Page {galleryMeta.page} of {galleryMeta.totalPages} (
                {galleryMeta.total} images)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={galleryPage <= 1}
                  onClick={() => setGalleryPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-gray-200 bg-white disabled:opacity-50 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  disabled={galleryPage >= galleryMeta.totalPages}
                  onClick={() =>
                    setGalleryPage((p) => Math.min(galleryMeta.totalPages, p + 1))
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-gray-200 bg-white disabled:opacity-50 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Inspect / Before-After Compare Lightbox */}
      {inspectingItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex flex-col p-4 sm:p-6"
          onClick={() => setInspectingItem(null)}
        >
          <div
            className="max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-3 pb-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-sm font-bold">
                {inspectingItem.curtainName || "Custom Curtain"} —{" "}
                {inspectingItem.userId?.name || "Unknown User"}
              </p>
              <p className="text-xs text-white/70">
                {inspectingItem.userId?.email} •{" "}
                {inspectingItem.headerStyle || "Wave Header"} •{" "}
                {inspectingItem.curtainRod || "Matte Black"} •{" "}
                {inspectingItem.drapeLength || "Floor-skimming"}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-md border border-white/20 bg-white/10 p-0.5 gap-0.5 text-xs">
                {(["split", "after", "before"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setModalMode(m)}
                    className={`px-3 py-1 rounded font-semibold capitalize cursor-pointer ${
                      modalMode === m
                        ? "bg-white text-[#004642]"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    {m === "split"
                      ? "Compare"
                      : m === "after"
                        ? "AI Result"
                        : "Original"}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setInspectingItem(null)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-md bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            className="relative flex-1 w-full max-w-6xl mx-auto rounded-lg overflow-hidden bg-black/40 select-none"
            onClick={(e) => e.stopPropagation()}
          >
            {modalMode === "split" ? (
              <>
                <Image
                  src={inspectingItem.generatedImageUrl}
                  alt="Generated result"
                  fill
                  unoptimized
                  className="object-contain pointer-events-none"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
                >
                  <Image
                    src={inspectingItem.roomImageUrl}
                    alt="Original room"
                    fill
                    unoptimized
                    className="object-contain"
                  />
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={splitPos}
                  onChange={(e) => setSplitPos(Number(e.target.value))}
                  aria-label="Compare original and generated"
                  className="slider"
                />
                <div
                  className="slider-line"
                  aria-hidden="true"
                  style={{ left: `${splitPos}%` }}
                />
                <div
                  className="slider-button"
                  aria-hidden="true"
                  style={{ left: `${splitPos}%` }}
                >
                  <span className="text-xs font-bold">‹ ›</span>
                </div>
              </>
            ) : (
              <Image
                src={
                  modalMode === "before"
                    ? inspectingItem.roomImageUrl
                    : inspectingItem.generatedImageUrl
                }
                alt={modalMode === "before" ? "Original room" : "AI Result"}
                fill
                unoptimized
                className="object-contain"
              />
            )}
          </div>
        </div>
      )}

      {/* Delete User Confirmation Modal */}
      {deletingUser && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => !isDeletingUser && setDeletingUser(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 space-y-4 shadow-lg"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Delete user account?
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-gray-800">
                    {deletingUser.name}
                  </span>{" "}
                  ({deletingUser.email})? They will no longer be able to log in.
                </p>
              </div>
              <button
                type="button"
                disabled={isDeletingUser}
                onClick={() => setDeletingUser(null)}
                className="text-gray-400 hover:text-gray-700 cursor-pointer"
                aria-label="Cancel delete user"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                disabled={isDeletingUser}
                onClick={() => setDeletingUser(null)}
                className="px-4 py-2 rounded-lg border border-gray-200 text-xs sm:text-sm font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeletingUser}
                onClick={handleDeleteUser}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-60 text-xs sm:text-sm font-semibold text-white cursor-pointer"
              >
                {isDeletingUser ? "Deleting..." : "Delete User"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
