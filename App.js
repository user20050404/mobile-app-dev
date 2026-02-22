import React, { useRef, useState, useEffect } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Alert,
  Animated,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function App() {
  const scrollViewRef = useRef(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [activeSection, setActiveSection] = useState('home');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Calculate section positions
  const sectionPositions = {
    home: 0,
    portfolio: 600,
    about: 1300,
    blog: 2100,
    contact: 2700
  };

  const scrollToSection = (sectionName) => {
    const position = sectionPositions[sectionName];
    if (position !== undefined) {
      setActiveSection(sectionName);
      scrollViewRef.current?.scrollTo({ y: position, animated: true });
    }
  };

  const handleSubmit = () => {
    if (!name || !email || !message) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      Alert.alert('Error', 'Please enter a valid email');
      return;
    }
    Alert.alert(
      'Success!',
      'Thank you for your message! I\'ll get back to you soon.',
      [{ text: 'Great!' }]
    );
    setName('');
    setEmail('');
    setMessage('');
  };

  const PortfolioItem = ({ title, description, icon }) => (
    <TouchableOpacity style={styles.portfolioItem} activeOpacity={0.9}>
      <View style={styles.portfolioImagePlaceholder}>
        <Ionicons name={icon || "code-slash"} size={50} color="#6C63FF" />
      </View>
      <View style={styles.portfolioInfo}>
        <Text style={styles.portfolioTitle}>{title}</Text>
        <Text style={styles.portfolioDescription}>{description}</Text>
        <View style={styles.portfolioTags}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>React</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>Node.js</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const BlogPost = ({ date, title, description }) => (
    <TouchableOpacity style={styles.blogPost} activeOpacity={0.9}>
      <View style={styles.blogImagePlaceholder}>
        <Ionicons name="document-text" size={40} color="#6C63FF" />
      </View>
      <View style={styles.blogContent}>
        <Text style={styles.blogDate}>{date}</Text>
        <Text style={styles.blogTitle}>{title}</Text>
        <Text style={styles.blogDescription}>{description}</Text>
        <View style={styles.readMoreButton}>
          <Text style={styles.readMore}>Read Article</Text>
          <Ionicons name="arrow-forward-circle" size={20} color="#6C63FF" />
        </View>
      </View>
    </TouchableOpacity>
  );

  const SkillBar = ({ skill, percentage }) => (
    <View style={styles.skillContainer}>
      <View style={styles.skillHeader}>
        <Text style={styles.skillName}>{skill}</Text>
        <Text style={styles.skillPercentage}>{percentage}</Text>
      </View>
      <View style={styles.skillBarBackground}>
        <View style={[styles.skillBarFill, { width: percentage }]} />
      </View>
    </View>
  );

  const ExperienceCard = ({ title, company, period, description }) => (
    <View style={styles.experienceCard}>
      <View style={styles.experienceIcon}>
        <Ionicons name="briefcase" size={24} color="#6C63FF" />
      </View>
      <View style={styles.experienceContent}>
        <Text style={styles.experienceTitle}>{title}</Text>
        <Text style={styles.experienceCompany}>{company}</Text>
        <Text style={styles.experiencePeriod}>{period}</Text>
        <Text style={styles.experienceDescription}>{description}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Navigation */}
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => scrollToSection('home')}>
          <Text style={styles.logo}>
            <Text style={styles.logoHighlight}>K</Text>A
          </Text>
        </TouchableOpacity>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.navMenu}
          contentContainerStyle={styles.navMenuContent}
        >
          {['home', 'portfolio', 'about', 'blog', 'contact'].map((section) => (
            <TouchableOpacity
              key={section}
              onPress={() => scrollToSection(section)}
              style={[styles.navItem, activeSection === section && styles.navItemActive]}
            >
              <Text style={[styles.navLink, activeSection === section && styles.navLinkActive]}>
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Main Scrollable Content */}
      <ScrollView 
        ref={scrollViewRef} 
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={(event) => {
          const offsetY = event.nativeEvent.contentOffset.y;
          // Update active section based on scroll position
          if (offsetY < 300) setActiveSection('home');
          else if (offsetY < 900) setActiveSection('portfolio');
          else if (offsetY < 1700) setActiveSection('about');
          else if (offsetY < 2400) setActiveSection('blog');
          else setActiveSection('contact');
        }}
      >
        {/* Home/Hero Section */}
        <Animated.View 
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]} 
          collapsable={false}
        >
          <View style={styles.heroContent}>
            <View style={styles.heroTextContainer}>
              <View style={styles.greetingBadge}>
                <Ionicons name="hand-right" size={18} color="#6C63FF" />
                <Text style={styles.greeting}>Welcome to my portfolio</Text>
              </View>
              <Text style={styles.heroTitle}>
                Hi, I'm <Text style={styles.highlight}>Kent</Text>
              </Text>
              <Text style={styles.heroSubtitle}>Web Developer & Designer</Text>
              <Text style={styles.description}>
                I design and develop solutions that bring ideas to life. With a passion for creating seamless digital experiences that engage users and drive results.
              </Text>
              <View style={styles.ctaButtons}>
                <TouchableOpacity 
                  style={styles.primaryButton} 
                  onPress={() => scrollToSection('about')}
                >
                  <Text style={styles.primaryButtonText}>More About Me</Text>
                  <Ionicons name="arrow-down" size={18} color="#FFFFFF" />
                </TouchableOpacity>
              </View>

              <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>3+</Text>
                  <Text style={styles.statLabel}>Years Experience</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>20+</Text>
                  <Text style={styles.statLabel}>Projects Done</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>15+</Text>
                  <Text style={styles.statLabel}>Happy Clients</Text>
                </View>
              </View>
            </View>
            
            <View style={styles.heroImageContainer}>
              <View style={styles.profileImageWrapper}>
                <Image 
                  source={require('./assets/profile.jpg')} 
                  style={styles.profileImage}
                />
                <View style={styles.onlineDot} />
                <View style={styles.experienceBadge}>
                  <Ionicons name="star" size={16} color="#FFD700" />
                  <Text style={styles.experienceBadgeText}>Top Rated</Text>
                </View>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Portfolio Section */}
        <View style={styles.section} collapsable={false}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Portfolio</Text>
            <Text style={styles.sectionSubtitle}>Check out my latest projects</Text>
            <View style={styles.sectionLine} />
          </View>
          
          <View style={styles.portfolioGrid}>
            <PortfolioItem 
              title="E-commerce Website"
              description="Full-stack e-commerce platform with React & Node.js"
              icon="cart"
            />
            <PortfolioItem 
              title="Task Management App"
              description="Vue.js application with Firebase backend"
              icon="checkbox"
            />
            <PortfolioItem 
              title="Portfolio Website"
              description="Responsive portfolio with PHP backend"
              icon="person"
            />
          </View>
          
          <TouchableOpacity style={styles.viewAllButton}>
            <Text style={styles.viewAllText}>View All Projects</Text>
            <Ionicons name="arrow-forward" size={16} color="#6C63FF" />
          </TouchableOpacity>
        </View>

        {/* About Section */}
        <View style={styles.section} collapsable={false}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>About Me</Text>
            <Text style={styles.sectionSubtitle}>My Background & Skills</Text>
            <View style={styles.sectionLine} />
          </View>

          <View style={styles.aboutIntro}>
            <Text style={styles.aboutText}>
              I'm a passionate web developer with a keen eye for design and a commitment to creating exceptional digital experiences. 
              I believe in writing clean, maintainable code and building applications that make a difference.
            </Text>
          </View>

          <TouchableOpacity style={styles.downloadButton}>
            <Ionicons name="document-text-outline" size={20} color="#FFFFFF" />
            <Text style={styles.downloadButtonText}>My Background</Text>
          </TouchableOpacity>

          <View style={styles.resumeCategory}>
            <View style={styles.categoryHeader}>
              <Ionicons name="briefcase-outline" size={24} color="#6C63FF" />
              <Text style={styles.categoryTitle}>Work Experience</Text>
            </View>
            
            <ExperienceCard 
              title="Senior Web Developer"
              company="Tech Solutions Inc."
              period="2026 - Present"
              description="Lead development of multiple web applications using modern frameworks. Mentor junior developers and implement best practices."
            />
            
            <ExperienceCard 
              title="Frontend Developer"
              company="Digital Agency"
              period="2024 - 2025"
              description="Developed responsive websites and web applications for various clients. Collaborated with design team to create intuitive user interfaces."
            />
          </View>

          <View style={styles.resumeCategory}>
            <View style={styles.categoryHeader}>
              <Ionicons name="school-outline" size={24} color="#6C63FF" />
              <Text style={styles.categoryTitle}>Education</Text>
            </View>
            
            <View style={styles.educationCard}>
              <View style={styles.educationIcon}>
                <Ionicons name="school" size={28} color="#6C63FF" />
              </View>
              <View style={styles.educationContent}>
                <Text style={styles.educationTitle}>Bachelor of Information Technology</Text>
                <Text style={styles.educationSchool}>University of Science and Technology of Southern Philippines</Text>
                <Text style={styles.educationYear}>2021 - 2025</Text>
                <View style={styles.educationBadge}>
                  <Ionicons name="star" size={14} color="#FFD700" />
                  <Text style={styles.educationBadgeText}>Cum Laude</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.resumeCategory}>
            <View style={styles.categoryHeader}>
              <Ionicons name="code-slash-outline" size={24} color="#6C63FF" />
              <Text style={styles.categoryTitle}>Technical Skills</Text>
            </View>
            
            <View style={styles.skillsGrid}>
              <SkillBar skill="HTML/CSS" percentage="95%" />
              <SkillBar skill="JavaScript" percentage="90%" />
              <SkillBar skill="PHP" percentage="85%" />
              <SkillBar skill="React" percentage="80%" />
              <SkillBar skill="Node.js" percentage="75%" />
              <SkillBar skill="Python" percentage="70%" />
            </View>
          </View>
        </View>

        {/* Blog Section */}
        <View style={styles.section} collapsable={false}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Blog</Text>
            <Text style={styles.sectionSubtitle}>Thoughts & tutorials</Text>
            <View style={styles.sectionLine} />
          </View>

          <View style={styles.blogGrid}>
            <BlogPost 
              date="March 15, 2024"
              title="Getting Started with PHP 8.3"
              description="Learn about the new features and improvements in the latest version of PHP, including typed class constants and more."
            />
            <BlogPost 
              date="February 28, 2024"
              title="Responsive Design Best Practices"
              description="Essential tips for creating websites that work perfectly on all devices, from mobile to desktop."
            />
            <BlogPost 
              date="January 10, 2024"
              title="React Native vs Flutter"
              description="A comprehensive comparison of the two leading cross-platform mobile development frameworks."
            />
          </View>
        </View>

        {/* Contact Section */}
        <View style={styles.section} collapsable={false}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Contact Me</Text>
            <Text style={styles.sectionSubtitle}>Let's work together</Text>
            <View style={styles.sectionLine} />
          </View>

          <View style={styles.contactWrapper}>
            <View style={styles.contactContainer}>
              <Text style={styles.contactFormTitle}>Send a Message</Text>
              
              <View style={styles.formGroup}>
                <Text style={styles.label}>Name</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons name="person-outline" size={18} color="#6C63FF" style={styles.inputIcon} />
                  <TextInput 
                    style={styles.input} 
                    placeholder="Your name" 
                    placeholderTextColor="#8A8CA6"
                    value={name}
                    onChangeText={setName}
                  />
                </View>
              </View>
              
              <View style={styles.formGroup}>
                <Text style={styles.label}>Email</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons name="mail-outline" size={18} color="#6C63FF" style={styles.inputIcon} />
                  <TextInput 
                    style={styles.input} 
                    placeholder="Your email" 
                    placeholderTextColor="#8A8CA6"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                  />
                </View>
              </View>
              
              <View style={styles.formGroup}>
                <Text style={styles.label}>Message</Text>
                <View style={[styles.inputWrapper, styles.textAreaWrapper]}>
                  <Ionicons name="chatbubble-outline" size={18} color="#6C63FF" style={styles.inputIcon} />
                  <TextInput 
                    style={[styles.input, styles.textArea]} 
                    placeholder="Your message" 
                    placeholderTextColor="#8A8CA6"
                    multiline 
                    numberOfLines={4}
                    value={message}
                    onChangeText={setMessage}
                  />
                </View>
              </View>
              
              <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                <Text style={styles.submitButtonText}>Send Message</Text>
                <Ionicons name="send-outline" size={18} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <View style={styles.contactInfo}>
              <Text style={styles.contactInfoTitle}>Contact Information</Text>
              
              <View style={styles.infoItem}>
                <View style={styles.infoIconContainer}>
                  <Ionicons name="mail" size={22} color="#FFFFFF" />
                </View>
                <View style={styles.infoText}>
                  <Text style={styles.infoLabel}>Email</Text>
                  <Text style={styles.infoValue}>kent.aligsao@example.com</Text>
                </View>
              </View>
              
              <View style={styles.infoItem}>
                <View style={styles.infoIconContainer}>
                  <Ionicons name="call" size={22} color="#FFFFFF" />
                </View>
                <View style={styles.infoText}>
                  <Text style={styles.infoLabel}>Phone</Text>
                  <Text style={styles.infoValue}>+63 999 999 9999</Text>
                </View>
              </View>
              
              <View style={styles.infoItem}>
                <View style={styles.infoIconContainer}>
                  <Ionicons name="location" size={22} color="#FFFFFF" />
                </View>
                <View style={styles.infoText}>
                  <Text style={styles.infoLabel}>Location</Text>
                  <Text style={styles.infoValue}>Cagayan de Oro City, Philippines</Text>
                </View>
              </View>

              <View style={styles.socialLinks}>
                <TouchableOpacity style={styles.socialIcon}>
                  <Ionicons name="logo-github" size={22} color="#FFFFFF" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialIcon}>
                  <Ionicons name="logo-linkedin" size={22} color="#FFFFFF" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialIcon}>
                  <Ionicons name="logo-twitter" size={22} color="#FFFFFF" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialIcon}>
                  <Ionicons name="logo-instagram" size={22} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Kent Aligsao. Crafted with passion</Text>
          <View style={styles.footerLinks}>
            <TouchableOpacity>
              <Text style={styles.footerLink}>Privacy</Text>
            </TouchableOpacity>
            <Text style={styles.footerDot}>•</Text>
            <TouchableOpacity>
              <Text style={styles.footerLink}>Terms</Text>
            </TouchableOpacity>
            <Text style={styles.footerDot}>•</Text>
            <TouchableOpacity>
              <Text style={styles.footerLink}>Sitemap</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FF',
  },
  navbar: {
    backgroundColor: '#FFFFFF',
    paddingTop: 12,
    paddingBottom: 12,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  logo: {
    fontSize: 28,
    fontWeight: '800',
    color: '#2A2D43',
    marginRight: 24,
  },
  logoHighlight: {
    color: '#6C63FF',
  },
  navMenu: {
    flex: 1,
  },
  navMenuContent: {
    paddingRight: 20,
  },
  navItem: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 2,
    borderRadius: 20,
  },
  navItemActive: {
    backgroundColor: '#6C63FF20',
  },
  navLink: {
    color: '#2A2D43',
    fontWeight: '500',
    fontSize: 15,
  },
  navLinkActive: {
    color: '#6C63FF',
    fontWeight: '600',
  },
  section: {
    padding: 24,
  },
  heroContent: {
    flexDirection: width > 768 ? 'row' : 'column',
    alignItems: 'center',
    gap: 40,
  },
  heroTextContainer: {
    flex: 1,
  },
  greetingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6C63FF20',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 30,
    alignSelf: 'flex-start',
    marginBottom: 16,
    gap: 8,
  },
  greeting: {
    fontSize: 14,
    color: '#6C63FF',
    fontWeight: '600',
  },
  heroTitle: {
    fontSize: 48,
    fontWeight: '800',
    color: '#2A2D43',
    marginBottom: 8,
  },
  highlight: {
    color: '#6C63FF',
  },
  heroSubtitle: {
    fontSize: 20,
    color: '#8A8CA6',
    marginBottom: 16,
    fontWeight: '400',
  },
  description: {
    fontSize: 16,
    color: '#2A2D43',
    lineHeight: 26,
    marginBottom: 24,
    opacity: 0.8,
  },
  ctaButtons: {
    flexDirection: 'row',
    marginBottom: 32,
  },
  primaryButton: {
    backgroundColor: '#6C63FF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    elevation: 3,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 60,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#6C63FF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#8A8CA6',
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#E0E0E0',
  },
  heroImageContainer: {
    flex: 1,
    alignItems: 'center',
  },
  profileImageWrapper: {
    position: 'relative',
  },
  profileImage: {
    width: 280,
    height: 280,
    borderRadius: 140,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4CAF50',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  experienceBadge: {
    position: 'absolute',
    top: 20,
    left: 20,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  experienceBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2A2D43',
  },
  sectionHeader: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#2A2D43',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: '#8A8CA6',
    marginBottom: 12,
  },
  sectionLine: {
    width: 60,
    height: 4,
    backgroundColor: '#6C63FF',
    borderRadius: 2,
  },
  portfolioGrid: {
    gap: 20,
  },
  portfolioItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  portfolioImagePlaceholder: {
    height: 180,
    backgroundColor: '#F0F0FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  portfolioInfo: {
    padding: 20,
  },
  portfolioTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2A2D43',
    marginBottom: 6,
  },
  portfolioDescription: {
    fontSize: 14,
    color: '#8A8CA6',
    marginBottom: 12,
    lineHeight: 20,
  },
  portfolioTags: {
    flexDirection: 'row',
    gap: 8,
  },
  tag: {
    backgroundColor: '#F0F0FF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  tagText: {
    fontSize: 12,
    color: '#6C63FF',
    fontWeight: '500',
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    gap: 8,
  },
  viewAllText: {
    color: '#6C63FF',
    fontSize: 16,
    fontWeight: '600',
  },
  aboutIntro: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  aboutText: {
    fontSize: 16,
    color: '#2A2D43',
    lineHeight: 24,
    opacity: 0.8,
  },
  downloadButton: {
    backgroundColor: '#6C63FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 40,
    marginBottom: 24,
    gap: 8,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  downloadButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  resumeCategory: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2A2D43',
  },
  experienceCard: {
    flexDirection: 'row',
    marginBottom: 20,
    padding: 16,
    backgroundColor: '#F8F9FF',
    borderRadius: 16,
  },
  experienceIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#6C63FF20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  experienceContent: {
    flex: 1,
  },
  experienceTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2A2D43',
    marginBottom: 4,
  },
  experienceCompany: {
    fontSize: 15,
    color: '#6C63FF',
    fontWeight: '600',
    marginBottom: 4,
  },
  experiencePeriod: {
    fontSize: 13,
    color: '#8A8CA6',
    marginBottom: 8,
  },
  experienceDescription: {
    fontSize: 14,
    color: '#2A2D43',
    opacity: 0.7,
    lineHeight: 20,
  },
  educationCard: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#F8F9FF',
    borderRadius: 16,
  },
  educationIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#6C63FF20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  educationContent: {
    flex: 1,
  },
  educationTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2A2D43',
    marginBottom: 4,
  },
  educationSchool: {
    fontSize: 15,
    color: '#6C63FF',
    fontWeight: '500',
    marginBottom: 4,
  },
  educationYear: {
    fontSize: 13,
    color: '#8A8CA6',
    marginBottom: 8,
  },
  educationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD70020',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    alignSelf: 'flex-start',
    gap: 4,
  },
  educationBadgeText: {
    fontSize: 12,
    color: '#B8860B',
    fontWeight: '600',
  },
  skillsGrid: {
    gap: 12,
  },
  skillContainer: {
    marginBottom: 16,
  },
  skillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  skillName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2A2D43',
  },
  skillPercentage: {
    fontSize: 15,
    fontWeight: '600',
    color: '#6C63FF',
  },
  skillBarBackground: {
    height: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  skillBarFill: {
    height: '100%',
    backgroundColor: '#6C63FF',
    borderRadius: 4,
  },
  blogGrid: {
    gap: 20,
  },
  blogPost: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  blogImagePlaceholder: {
    height: 180,
    backgroundColor: '#F0F0FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  blogContent: {
    padding: 20,
  },
  blogDate: {
    fontSize: 13,
    color: '#6C63FF',
    marginBottom: 8,
    fontWeight: '600',
  },
  blogTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2A2D43',
    marginBottom: 8,
  },
  blogDescription: {
    fontSize: 14,
    color: '#8A8CA6',
    lineHeight: 20,
    marginBottom: 16,
  },
  readMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  readMore: {
    color: '#6C63FF',
    fontSize: 15,
    fontWeight: '600',
  },
  contactWrapper: {
    gap: 20,
  },
  contactContainer: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  contactFormTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2A2D43',
    marginBottom: 24,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2A2D43',
    marginBottom: 8,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 16,
    paddingHorizontal: 16,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 15,
    color: '#2A2D43',
  },
  textAreaWrapper: {
    alignItems: 'flex-start',
    minHeight: 120,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
    paddingTop: 14,
  },
  submitButton: {
    backgroundColor: '#6C63FF',
    padding: 16,
    borderRadius: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  contactInfo: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  contactInfoTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2A2D43',
    marginBottom: 24,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  infoIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#6C63FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  infoText: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 13,
    color: '#8A8CA6',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2A2D43',
  },
  socialLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: 24,
    flexWrap: 'wrap',
  },
  socialIcon: {
    backgroundColor: '#6C63FF',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  footer: {
    padding: 24,
    backgroundColor: '#2A2D43',
    alignItems: 'center',
  },
  footerText: {
    color: '#FFFFFF',
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 12,
  },
  footerLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  footerLink: {
    color: '#FFFFFF',
    fontSize: 13,
    opacity: 0.6,
  },
  footerDot: {
    color: '#FFFFFF',
    opacity: 0.3,
  },
});