import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
  Dimensions,
  Platform,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

// ============ COLORS & THEME ============
const COLORS = {
  primary: '#C4A469', // Golden header
  accent: '#4ECDC4', // Teal/green accent
  dark: '#1a1a1a',
  darkCard: '#2d2d2d',
  text: '#ffffff',
  textSecondary: '#a0a0a0',
  blue: '#3B82F6', // Pin color
  red: '#FF6B6B',
  green: '#2ecc71',
};

// ============ MOCK DATA ============
const mockMeasurements = [
  { id: 1, name: 'Ruộng A', area: 2.5, unit: 'ha', date: '2024-01-15', coords: '2' },
  { id: 2, name: 'Ruộng B', area: 1.8, unit: 'ha', date: '2024-01-10', coords: '3' },
  { id: 3, name: 'Ruộng C', area: 3.2, unit: 'ha', date: '2024-01-05', coords: '7' },
  { id: 5, name: 'Ruộng D', area: 1.5, unit: 'ha', date: '2023-12-28', coords: '5' },
  { id: 8, name: 'Ruộng E', area: 0.8, unit: 'ha', date: '2023-12-20', coords: '8' },
];

// ============ COMPONENTS ============

// Map Screen
function MapScreen() {
  return (
    <View style={styles.container}>
      {/* Mock Map */}
      <View style={styles.mapContainer}>
        <View style={styles.mockMap}>
          <Text style={styles.mapText}>Google Maps View</Text>
          {/* Mock pins */}
          <View style={[styles.pin, { top: '20%', left: '15%' }]}>
            <Text style={styles.pinLabel}>2</Text>
          </View>
          <View style={[styles.pin, { top: '22%', left: '25%' }]}>
            <Text style={styles.pinLabel}>3</Text>
          </View>
          <View style={[styles.pin, { top: '35%', left: '30%' }]}>
            <Text style={styles.pinLabel}>7</Text>
          </View>
          <View style={[styles.pin, { top: '50%', left: '50%' }]}>
            <Text style={styles.pinLabel}>5</Text>
          </View>
          <View style={[styles.pin, { top: '45%', left: '20%' }]}>
            <Text style={styles.pinLabel}>8</Text>
          </View>
          <View style={[styles.pin, { top: '55%', right: '5%' }]}>
            <Text style={styles.pinLabel}>10+</Text>
          </View>
        </View>
      </View>

      {/* Menu Bar */}
      <View style={styles.menuBar}>
        <TouchableOpacity style={styles.menuOption}>
          <Text style={styles.menuText}>Chọn nhiều mục</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuOption}>
          <Text style={styles.menuText}>Nhập khẩu</Text>
        </TouchableOpacity>
      </View>

      {/* Floating Action Buttons */}
      <TouchableOpacity style={[styles.fab, { bottom: 120 }]}>
        <Text style={styles.fabText}>⊙</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.fab, { bottom: 60 }]}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* Create New Button */}
      <TouchableOpacity style={styles.createBtn}>
        <Text style={styles.createBtnText}>✏️ Tạo mới</Text>
      </TouchableOpacity>
    </View>
  );
}

// List Screen
function ListScreen() {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Các Phép Đo Của Tôi</Text>
          <Text style={styles.listCount}>{mockMeasurements.length} mục</Text>
        </View>

        {mockMeasurements.map((item) => (
          <TouchableOpacity key={item.id} style={styles.listItem}>
            <View>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemMeta}>{item.date} • {item.area} {item.unit}</Text>
            </View>
            <Text style={styles.itemArrow}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

// Groups Screen
function GroupsScreen() {
  const groups = [
    { id: 1, name: 'Dự Án Đắk Lắk', count: 5, icon: '🏘️' },
    { id: 2, name: 'Khảo Sát Cà Phê', count: 8, icon: '☕' },
    { id: 3, name: 'Lúa Hè - Thu', count: 3, icon: '🌾' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Nhóm Phép Đo</Text>
        </View>

        {groups.map((group) => (
          <TouchableOpacity key={group.id} style={styles.groupCard}>
            <Text style={styles.groupIcon}>{group.icon}</Text>
            <View style={styles.groupInfo}>
              <Text style={styles.groupName}>{group.name}</Text>
              <Text style={styles.groupCount}>{group.count} phép đo</Text>
            </View>
            <Text style={styles.itemArrow}>›</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.addGroupBtn}>
          <Text style={styles.addGroupBtnText}>+ Tạo Nhóm Mới</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

// Search Screen
function SearchScreen() {
  const [searchText, setSearchText] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.searchHeader}>
        <View style={styles.searchInputContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm kiếm phép đo..."
            placeholderTextColor={COLORS.textSecondary}
            value={searchText}
            onChangeText={setSearchText}
          />
          <Text style={styles.searchIcon}>🔍</Text>
        </View>
      </View>

      {searchText === '' ? (
        <View style={styles.emptySearch}>
          <Text style={styles.emptyIcon}>📍</Text>
          <Text style={styles.emptyText}>Tìm kiếm các phép đo của bạn</Text>
          <Text style={styles.emptySubtext}>Nhập tên, ngày hoặc vị trí</Text>
        </View>
      ) : (
        <ScrollView style={styles.scrollView}>
          <View style={styles.searchResults}>
            {mockMeasurements
              .filter((m) =>
                m.name.toLowerCase().includes(searchText.toLowerCase())
              )
              .map((item) => (
                <TouchableOpacity key={item.id} style={styles.listItem}>
                  <View>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemMeta}>{item.date} • {item.area} {item.unit}</Text>
                  </View>
                  <Text style={styles.itemArrow}>›</Text>
                </TouchableOpacity>
              ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

// Profile Screen
function ProfileScreen() {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>TĐ</Text>
          </View>
          <View>
            <Text style={styles.profileName}>Turr Thanh Dũng</Text>
            <Text style={styles.profileEmail}>thanhdungcpdl@gmail.com</Text>
          </View>
        </View>

        <View style={styles.menuSection}>
          <TouchableOpacity style={styles.menuItemProfile}>
            <Text style={styles.menuIcon}>🗺️</Text>
            <Text style={styles.menuLabel}>Bản đồ</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItemProfile}>
            <Text style={styles.menuIcon}>📋</Text>
            <Text style={styles.menuLabel}>Danh sách</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItemProfile}>
            <Text style={styles.menuIcon}>🏘️</Text>
            <Text style={styles.menuLabel}>Nhóm</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItemProfile}>
            <Text style={styles.menuIcon}>🔄</Text>
            <Text style={styles.menuLabel}>Đồng bộ ngày bây giờ</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItemProfile}>
            <Text style={styles.menuIcon}>🛒</Text>
            <Text style={styles.menuLabel}>Mua</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItemProfile}>
            <Text style={styles.menuIcon}>💬</Text>
            <Text style={styles.menuLabel}>Liên hệ</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItemProfile}>
            <Text style={styles.menuIcon}>💡</Text>
            <Text style={styles.menuLabel}>Bình chọn cho Tính năng</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.premiumBtn}>
          <Text style={styles.premiumBtnText}>7-day for free. Try now!</Text>
          <Text style={styles.premiumBtnSmall}>Then 1.999.000 đ/year • Cancel anytime</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

// Settings Screen
function SettingsScreen() {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.settingsHeader}>
          <Text style={styles.sectionTitle}>Cài Đặt</Text>
        </View>

        <View style={styles.settingSection}>
          <Text style={styles.settingSectionTitle}>Hiển Thị</Text>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingLabel}>Chế độ Tối</Text>
            <Text style={styles.toggleOn}>●</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingLabel}>Ngôn Ngữ</Text>
            <Text style={styles.settingValue}>Tiếng Việt</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.settingSection}>
          <Text style={styles.settingSectionTitle}>Bản Đồ</Text>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingLabel}>Loại Bản Đồ Mặc Định</Text>
            <Text style={styles.settingValue}>Vệ tinh</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingLabel}>Độ Phân Giải GPS</Text>
            <Text style={styles.settingValue}>Cao</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.settingSection}>
          <Text style={styles.settingSectionTitle}>Dữ Liệu</Text>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingLabel}>Sao Lưu Tự Động</Text>
            <Text style={styles.toggleOn}>●</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingLabel}>Xóa Bộ Nhớ Đệm</Text>
            <Text style={styles.settingValue}>256 MB</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutBtnText}>Đăng Xuất</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

// ============ MAIN APP ============
export default function App() {
  const [activeTab, setActiveTab] = useState('map');

  const renderScreen = () => {
    switch (activeTab) {
      case 'map':
        return <MapScreen />;
      case 'list':
        return <ListScreen />;
      case 'groups':
        return <GroupsScreen />;
      case 'search':
        return <SearchScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <MapScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.appContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Field Area Measure</Text>
          <View style={styles.headerRight}>
            <Text style={styles.headerIcon}>⚙️</Text>
          </View>
        </View>

        {/* Screen Content */}
        {renderScreen()}

        {/* Bottom Tab Navigation */}
        <View style={styles.tabBar}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'map' && styles.tabActive]}
            onPress={() => setActiveTab('map')}
          >
            <Text style={styles.tabIcon}>🗺️</Text>
            <Text style={[styles.tabLabel, activeTab === 'map' && styles.tabLabelActive]}>
              Bản đồ
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'list' && styles.tabActive]}
            onPress={() => setActiveTab('list')}
          >
            <Text style={styles.tabIcon}>📋</Text>
            <Text style={[styles.tabLabel, activeTab === 'list' && styles.tabLabelActive]}>
              Danh sách
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'groups' && styles.tabActive]}
            onPress={() => setActiveTab('groups')}
          >
            <Text style={styles.tabIcon}>🏘️</Text>
            <Text style={[styles.tabLabel, activeTab === 'groups' && styles.tabLabelActive]}>
              Nhóm
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'search' && styles.tabActive]}
            onPress={() => setActiveTab('search')}
          >
            <Text style={styles.tabIcon}>🔍</Text>
            <Text style={[styles.tabLabel, activeTab === 'search' && styles.tabLabelActive]}>
              Tìm kiếm
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'profile' && styles.tabActive]}
            onPress={() => setActiveTab('profile')}
          >
            <Text style={styles.tabIcon}>👤</Text>
            <Text style={[styles.tabLabel, activeTab === 'profile' && styles.tabLabelActive]}>
              Hồ sơ
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'settings' && styles.tabActive]}
            onPress={() => setActiveTab('settings')}
          >
            <Text style={styles.tabIcon}>⚙️</Text>
            <Text style={[styles.tabLabel, activeTab === 'settings' && styles.tabLabelActive]}>
              Cài đặt
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

// ============ STYLES ============
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.dark,
  },
  appContainer: {
    flex: 1,
    backgroundColor: COLORS.dark,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.dark,
  },
  scrollView: {
    flex: 1,
  },

  // HEADER
  header: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#b8945f',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.dark,
    letterSpacing: 0.5,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 12,
  },
  headerIcon: {
    fontSize: 20,
  },

  // MAP SCREEN
  mapContainer: {
    flex: 1,
    overflow: 'hidden',
  },
  mockMap: {
    flex: 1,
    backgroundColor: '#4a5d4a',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mapText: {
    color: COLORS.text,
    fontSize: 14,
    position: 'absolute',
    bottom: 20,
    left: 20,
  },
  pin: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.blue,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#ffffff',
    zIndex: 10,
  },
  pinLabel: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 14,
  },
  menuBar: {
    backgroundColor: COLORS.darkCard,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    gap: 20,
  },
  menuOption: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: COLORS.dark,
    borderRadius: 8,
  },
  menuText: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    right: 16,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.text,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  fabText: {
    fontSize: 24,
    color: COLORS.dark,
    fontWeight: '700',
  },
  createBtn: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    backgroundColor: COLORS.text,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    flexDirection: 'row',
    gap: 8,
  },
  createBtnText: {
    color: COLORS.dark,
    fontWeight: '600',
    fontSize: 13,
  },

  // LIST SCREEN
  listHeader: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.darkCard,
  },
  listTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  listCount: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  listItem: {
    backgroundColor: COLORS.darkCard,
    marginHorizontal: 12,
    marginVertical: 6,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  itemMeta: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  itemArrow: {
    fontSize: 20,
    color: COLORS.textSecondary,
  },

  // GROUPS SCREEN
  groupCard: {
    backgroundColor: COLORS.darkCard,
    marginHorizontal: 12,
    marginVertical: 8,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  groupIcon: {
    fontSize: 32,
  },
  groupInfo: {
    flex: 1,
  },
  groupName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  groupCount: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  addGroupBtn: {
    marginHorizontal: 12,
    marginVertical: 16,
    paddingVertical: 12,
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderRadius: 10,
    alignItems: 'center',
  },
  addGroupBtnText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
  },

  // SEARCH SCREEN
  searchHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.darkCard,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.darkCard,
    borderRadius: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    color: COLORS.text,
    fontSize: 14,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 4,
  },
  emptySearch: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  emptySubtext: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  searchResults: {
    paddingVertical: 8,
  },

  // PROFILE SCREEN
  profileHeader: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.darkCard,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: COLORS.dark,
    fontSize: 20,
    fontWeight: '700',
  },
  profileName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 2,
  },
  profileEmail: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  menuSection: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.darkCard,
  },
  menuItemProfile: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  menuIcon: {
    fontSize: 20,
  },
  menuLabel: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
  },
  menuArrow: {
    fontSize: 18,
    color: COLORS.textSecondary,
  },
  premiumBtn: {
    marginHorizontal: 16,
    marginVertical: 24,
    marginBottom: 40,
    paddingVertical: 20,
    backgroundColor: COLORS.blue,
    borderRadius: 12,
    alignItems: 'center',
  },
  premiumBtnText: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 4,
  },
  premiumBtnSmall: {
    color: COLORS.text,
    fontSize: 11,
    opacity: 0.9,
  },

  // SETTINGS SCREEN
  settingsHeader: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.darkCard,
  },
  settingSection: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.darkCard,
    paddingVertical: 12,
  },
  settingSectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  settingLabel: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
  },
  settingValue: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  toggleOn: {
    color: COLORS.accent,
    fontSize: 16,
  },
  logoutBtn: {
    marginHorizontal: 16,
    marginVertical: 24,
    marginBottom: 40,
    paddingVertical: 12,
    borderWidth: 2,
    borderColor: COLORS.red,
    borderRadius: 10,
    alignItems: 'center',
  },
  logoutBtnText: {
    color: COLORS.red,
    fontWeight: '600',
    fontSize: 14,
  },

  // TAB BAR
  tabBar: {
    backgroundColor: COLORS.darkCard,
    borderTopWidth: 1,
    borderTopColor: COLORS.dark,
    flexDirection: 'row',
    paddingBottom: Platform.OS === 'ios' ? 20 : 0,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  tabActive: {
    backgroundColor: COLORS.dark,
  },
  tabIcon: {
    fontSize: 20,
  },
  tabLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  tabLabelActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },

  // UTILITIES
  spacer: {
    height: 40,
  },
});
