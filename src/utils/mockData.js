// Mock user data
export const currentUser = {
  id: "user1",
  name: "John Doe",
  email: "john.doe@example.com",
  balance: 2500.75,
  profilePic: "https://randomuser.me/api/portraits/men/32.jpg",
}

// Mock nearby users for Airdrop-style payments
export const nearbyUsers = [
  {
    id: "user2",
    name: "Sarah Johnson",
    profilePic: "https://randomuser.me/api/portraits/women/44.jpg",
    distance: "2m away",
  },
  {
    id: "user3",
    name: "Michael Brown",
    profilePic: "https://randomuser.me/api/portraits/men/22.jpg",
    distance: "5m away",
  },
  {
    id: "user4",
    name: "Emily Davis",
    profilePic: "https://randomuser.me/api/portraits/women/67.jpg",
    distance: "8m away",
  },
  {
    id: "user5",
    name: "Robert Wilson",
    profilePic: "https://randomuser.me/api/portraits/men/91.jpg",
    distance: "12m away",
  },
  {
    id: "user6",
    name: "Jennifer Taylor",
    profilePic: "https://randomuser.me/api/portraits/women/12.jpg",
    distance: "15m away",
  },
]

// Mock transaction history
export const transactions = [
  {
    id: "tx1",
    type: "sent",
    amount: 50.0,
    recipient: {
      id: "user2",
      name: "Sarah Johnson",
      profilePic: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    date: "2023-05-15T14:30:00",
    status: "completed",
    note: "Lunch payment",
  },
  {
    id: "tx2",
    type: "received",
    amount: 25.5,
    sender: {
      id: "user3",
      name: "Michael Brown",
      profilePic: "https://randomuser.me/api/portraits/men/22.jpg",
    },
    date: "2023-05-14T09:15:00",
    status: "completed",
    note: "Coffee money",
  },
  {
    id: "tx3",
    type: "sent",
    amount: 200.0,
    recipient: {
      id: "user4",
      name: "Emily Davis",
      profilePic: "https://randomuser.me/api/portraits/women/67.jpg",
    },
    date: "2023-05-10T18:45:00",
    status: "completed",
    note: "Rent share",
  },
  {
    id: "tx4",
    type: "received",
    amount: 75.25,
    sender: {
      id: "user5",
      name: "Robert Wilson",
      profilePic: "https://randomuser.me/api/portraits/men/91.jpg",
    },
    date: "2023-05-08T11:20:00",
    status: "completed",
    note: "Movie tickets",
  },
  {
    id: "tx5",
    type: "sent",
    amount: 15.0,
    recipient: {
      id: "user6",
      name: "Jennifer Taylor",
      profilePic: "https://randomuser.me/api/portraits/women/12.jpg",
    },
    date: "2023-05-05T16:10:00",
    status: "completed",
    note: "Snacks",
  },
]
