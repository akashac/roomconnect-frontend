export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export type UserType = 'STUDENT' | 'WORKING_PROFESSIONAL' | 'ROOM_PROVIDER' | 'LANDLORD';
export type AccommodationType = 'ROOM' | 'WG_ROOM' | 'APARTMENT' | 'SUBLEASE' | 'SHARED_APARTMENT';

export interface User {
  id: string; firstName: string; lastName: string; name: string; email: string; phone?: string; city?: string; country: string; about?: string; organization?: string; jobTitle?: string; profileImage?: string; userType: UserType; preferredCity?: string; maximumBudget?: string; preferredMoveIn?: string; preferredType?: AccommodationType; verificationStatus: string; createdAt: string;
}

export interface ListingImage { id: string; imageUrl: string; position: number }
export interface Listing {
  id: string; userId: string; title: string; description: string; intent: 'OFFERING' | 'LOOKING_FOR'; accommodationType: AccommodationType; country: string; city: string; area?: string; address?: string; rent?: string; budgetMin?: string; budgetMax?: string; deposit?: string; additionalCosts?: string; availableFrom: string; minimumDurationMonths?: number; maximumDurationMonths?: number; furnished?: boolean; registrationAvailable?: boolean; utilitiesIncluded?: boolean; internet?: boolean; washingMachine?: boolean; balcony?: boolean; petsAllowed?: boolean; smokingAllowed?: boolean; studentPreferred?: boolean; professionalPreferred?: boolean; contractAvailable?: boolean; genderPreference?: string; contactPreference?: string; status: string; expiresAt?: string; images: ListingImage[]; user: Pick<User, 'id' | 'name' | 'profileImage' | 'verificationStatus' | 'createdAt'>; _count?: { favorites: number };
}

export interface Message { id: string; senderId: string; recipientId?: string; content: string; readAt?: string; createdAt: string; sender: { id: string; name: string } }
export interface Conversation { id: string; listing: Pick<Listing, 'id' | 'title' | 'userId' | 'images'>; user1: Pick<User, 'id' | 'name' | 'profileImage'>; user2: Pick<User, 'id' | 'name' | 'profileImage'>; messages: Message[]; unreadCount: number }
