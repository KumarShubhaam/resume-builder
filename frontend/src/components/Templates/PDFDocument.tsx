import { Page, Text, View, Document, StyleSheet, Link } from '@react-pdf/renderer';
import type { ResumeData } from '../../schema/resumeSchema';

// Common Styles
const styles = StyleSheet.create({
  page: { padding: 30, fontSize: 11, fontFamily: 'Helvetica' },
  section: { marginBottom: 10 },
  header: { fontSize: 24, marginBottom: 5, textAlign: 'center', fontWeight: 'bold' },
  contact: { fontSize: 10, textAlign: 'center', color: '#666', marginBottom: 15 },
  heading: { fontSize: 14, borderBottom: '1 solid #ccc', paddingBottom: 3, marginBottom: 5, marginTop: 10, fontWeight: 'bold' },
  bold: { fontWeight: 'bold' },
  italic: { fontStyle: 'italic', color: '#444' },
  text: { marginBottom: 3 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  link: { color: '#0055cc', textDecoration: 'none' }
});

const ModernStyles = StyleSheet.create({
  page: { padding: 40, fontSize: 11, fontFamily: 'Helvetica' },
  headerContainer: { backgroundColor: '#4f46e5', color: '#fff', padding: 20, margin: -40, marginBottom: 20 },
  header: { fontSize: 26, marginBottom: 5 },
  contact: { fontSize: 10, color: '#e0e7ff' },
  heading: { fontSize: 14, color: '#4f46e5', borderBottom: '1 solid #4f46e5', paddingBottom: 3, marginBottom: 8, marginTop: 15 },
});

export const ClassicTemplate = ({ data }: { data: ResumeData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.header}>{data.personalInfo.fullName || 'Your Name'}</Text>
        <Text style={styles.contact}>
          {data.personalInfo.email} 
          {data.personalInfo.phone ? ` | ${data.personalInfo.phone}` : ''} 
          {data.personalInfo.address ? ` | ${data.personalInfo.address}` : ''}
          {data.personalInfo.portfolio ? ` | ${data.personalInfo.portfolio}` : ''}
        </Text>
        {data.personalInfo.summary && <Text style={styles.text}>{data.personalInfo.summary}</Text>}
      </View>

      {data.experience.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.heading}>Experience</Text>
          {data.experience.map((exp, i) => (
            <View key={i} style={{ marginBottom: 5 }}>
              <View style={styles.row}>
                <Text style={styles.bold}>{exp.title}</Text>
                <Text style={styles.text}>{exp.startDate} - {exp.endDate}</Text>
              </View>
              <Text style={styles.italic}>{exp.company} {exp.location ? `- ${exp.location}` : ''}</Text>
              {exp.description && <Text style={styles.text}>{exp.description}</Text>}
            </View>
          ))}
        </View>
      )}

      {data.education.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.heading}>Education</Text>
          {data.education.map((edu, i) => (
            <View key={i} style={{ marginBottom: 5 }}>
              <View style={styles.row}>
                <Text style={styles.bold}>{edu.institution}</Text>
                <Text style={styles.text}>{edu.startDate} - {edu.endDate}</Text>
              </View>
              <Text style={styles.text}>{edu.degree} in {edu.fieldOfStudy}</Text>
            </View>
          ))}
        </View>
      )}

      {data.projects && data.projects.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.heading}>Projects</Text>
          {data.projects.map((proj, i) => (
            <View key={i} style={{ marginBottom: 5 }}>
              <View style={styles.row}>
                <Text style={styles.bold}>{proj.title}</Text>
                {proj.link && <Link src={proj.link} style={styles.link}>{proj.link}</Link>}
              </View>
              {proj.description && <Text style={styles.text}>{proj.description}</Text>}
            </View>
          ))}
        </View>
      )}

      {data.skills.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.heading}>Skills</Text>
          <Text style={styles.text}>{data.skills.join(', ')}</Text>
        </View>
      )}

      {data.languages && data.languages.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.heading}>Languages</Text>
          {data.languages.map((lang, i) => (
            <Text key={i} style={styles.text}>
              <Text style={styles.bold}>{lang.name}</Text>{lang.proficiency && ` - ${lang.proficiency}`}
            </Text>
          ))}
        </View>
      )}
    </Page>
  </Document>
);

export const ModernTemplate = ({ data }: { data: ResumeData }) => (
  <Document>
    <Page size="A4" style={ModernStyles.page}>
      <View style={ModernStyles.headerContainer}>
        <Text style={ModernStyles.header}>{data.personalInfo.fullName || 'Your Name'}</Text>
        <Text style={ModernStyles.contact}>
          {data.personalInfo.email} 
          {data.personalInfo.phone ? ` • ${data.personalInfo.phone}` : ''}
          {data.personalInfo.portfolio ? ` • ${data.personalInfo.portfolio}` : ''}
        </Text>
      </View>
      
      {data.personalInfo.summary && <Text style={{...styles.text, marginBottom: 15}}>{data.personalInfo.summary}</Text>}

      {data.experience.length > 0 && (
        <View style={styles.section}>
          <Text style={ModernStyles.heading}>EXPERIENCE</Text>
          {data.experience.map((exp, i) => (
            <View key={i} style={{ marginBottom: 8 }}>
              <View style={styles.row}>
                <Text style={styles.bold}>{exp.title}</Text>
                <Text style={styles.italic}>{exp.startDate} - {exp.endDate}</Text>
              </View>
              <Text style={{ ...styles.italic, color: '#4f46e5' }}>{exp.company}</Text>
              {exp.description && <Text style={styles.text}>{exp.description}</Text>}
            </View>
          ))}
        </View>
      )}

      {data.education.length > 0 && (
        <View style={styles.section}>
          <Text style={ModernStyles.heading}>EDUCATION</Text>
          {data.education.map((edu, i) => (
            <View key={i} style={{ marginBottom: 5 }}>
              <View style={styles.row}>
                <Text style={styles.bold}>{edu.institution}</Text>
                <Text style={styles.italic}>{edu.startDate} - {edu.endDate}</Text>
              </View>
              <Text style={styles.text}>{edu.degree} in {edu.fieldOfStudy}</Text>
            </View>
          ))}
        </View>
      )}

      {data.projects && data.projects.length > 0 && (
        <View style={styles.section}>
          <Text style={ModernStyles.heading}>PROJECTS</Text>
          {data.projects.map((proj, i) => (
            <View key={i} style={{ marginBottom: 5 }}>
              <View style={styles.row}>
                <Text style={styles.bold}>{proj.title}</Text>
                {proj.link && <Text style={{color: '#4f46e5', fontSize: 10}}>{proj.link}</Text>}
              </View>
              {proj.description && <Text style={styles.text}>{proj.description}</Text>}
            </View>
          ))}
        </View>
      )}

      {data.skills.length > 0 && (
        <View style={styles.section}>
          <Text style={ModernStyles.heading}>SKILLS</Text>
          <Text style={styles.text}>{data.skills.join(' • ')}</Text>
        </View>
      )}

      {data.languages && data.languages.length > 0 && (
        <View style={styles.section}>
          <Text style={ModernStyles.heading}>LANGUAGES</Text>
          <Text style={styles.text}>
            {data.languages.map(l => `${l.name} ${l.proficiency ? `(${l.proficiency})` : ''}`).join(' • ')}
          </Text>
        </View>
      )}
    </Page>
  </Document>
);

const CreativeStyles = StyleSheet.create({
  page: { padding: 30, fontSize: 11, fontFamily: 'Helvetica', backgroundColor: '#fdfbf7' },
  headerContainer: { borderLeft: '4 solid #10b981', paddingLeft: 15, marginBottom: 20 },
  header: { fontSize: 26, fontWeight: 'bold', color: '#064e3b' },
  contact: { fontSize: 10, color: '#047857', marginTop: 5 },
  heading: { fontSize: 14, color: '#10b981', fontWeight: 'bold', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 },
  section: { marginBottom: 15 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 },
  bold: { fontWeight: 'bold', color: '#064e3b' },
  italic: { fontStyle: 'italic', color: '#059669' },
  text: { color: '#374151' }
});

export const CreativeTemplate = ({ data }: { data: ResumeData }) => (
  <Document>
    <Page size="A4" style={CreativeStyles.page}>
      <View style={CreativeStyles.headerContainer}>
        <Text style={CreativeStyles.header}>{data.personalInfo.fullName || 'Your Name'}</Text>
        <Text style={CreativeStyles.contact}>
          {data.personalInfo.email} 
          {data.personalInfo.phone ? ` // ${data.personalInfo.phone}` : ''}
          {data.personalInfo.portfolio ? ` // ${data.personalInfo.portfolio}` : ''}
        </Text>
      </View>
      
      {data.personalInfo.summary && (
        <View style={CreativeStyles.section}>
          <Text style={CreativeStyles.heading}>Summary</Text>
          <Text style={CreativeStyles.text}>{data.personalInfo.summary}</Text>
        </View>
      )}

      {data.experience.length > 0 && (
        <View style={CreativeStyles.section}>
          <Text style={CreativeStyles.heading}>Experience</Text>
          {data.experience.map((exp, i) => (
            <View key={i} style={{ marginBottom: 10 }}>
              <View style={CreativeStyles.row}>
                <Text style={CreativeStyles.bold}>{exp.title}</Text>
                <Text style={CreativeStyles.italic}>{exp.startDate} - {exp.endDate}</Text>
              </View>
              <Text style={{ ...CreativeStyles.italic, marginBottom: 3 }}>{exp.company}</Text>
              {exp.description && <Text style={CreativeStyles.text}>{exp.description}</Text>}
            </View>
          ))}
        </View>
      )}

      {data.education.length > 0 && (
        <View style={CreativeStyles.section}>
          <Text style={CreativeStyles.heading}>Education</Text>
          {data.education.map((edu, i) => (
            <View key={i} style={{ marginBottom: 10 }}>
              <View style={CreativeStyles.row}>
                <Text style={CreativeStyles.bold}>{edu.institution}</Text>
                <Text style={CreativeStyles.italic}>{edu.startDate} - {edu.endDate}</Text>
              </View>
              <Text style={CreativeStyles.text}>{edu.degree} in {edu.fieldOfStudy}</Text>
            </View>
          ))}
        </View>
      )}

      {data.projects && data.projects.length > 0 && (
        <View style={CreativeStyles.section}>
          <Text style={CreativeStyles.heading}>Projects</Text>
          {data.projects.map((proj, i) => (
            <View key={i} style={{ marginBottom: 10 }}>
              <Text style={CreativeStyles.bold}>{proj.title}</Text>
              {proj.link && <Text style={CreativeStyles.italic}>{proj.link}</Text>}
              {proj.description && <Text style={CreativeStyles.text}>{proj.description}</Text>}
            </View>
          ))}
        </View>
      )}

      {data.skills.length > 0 && (
        <View style={CreativeStyles.section}>
          <Text style={CreativeStyles.heading}>Skills</Text>
          <Text style={CreativeStyles.text}>{data.skills.join(' / ')}</Text>
        </View>
      )}

      {data.languages && data.languages.length > 0 && (
        <View style={CreativeStyles.section}>
          <Text style={CreativeStyles.heading}>Languages</Text>
          <Text style={CreativeStyles.text}>
            {data.languages.map(l => `${l.name} ${l.proficiency ? `(${l.proficiency})` : ''}`).join(' / ')}
          </Text>
        </View>
      )}
    </Page>
  </Document>
);

const ProfessionalStyles = StyleSheet.create({
  page: { padding: 40, fontSize: 10, fontFamily: 'Helvetica', color: '#1f2937' },
  header: { fontSize: 22, fontWeight: 'bold', color: '#111827', textAlign: 'center', marginBottom: 5, textTransform: 'uppercase', letterSpacing: 1 },
  contactRow: { flexDirection: 'row', justifyContent: 'center', gap: 10, marginBottom: 15, fontSize: 9, color: '#4b5563' },
  heading: { fontSize: 12, fontWeight: 'bold', color: '#111827', borderBottom: '1 solid #000', paddingBottom: 2, marginBottom: 8, marginTop: 12, textTransform: 'uppercase' },
  section: { marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  bold: { fontWeight: 'bold', color: '#111827' },
  text: { marginBottom: 2, lineHeight: 1.4 },
});

export const ProfessionalTemplate = ({ data }: { data: ResumeData }) => (
  <Document>
    <Page size="A4" style={ProfessionalStyles.page}>
      <Text style={ProfessionalStyles.header}>{data.personalInfo.fullName || 'YOUR NAME'}</Text>
      
      <View style={ProfessionalStyles.contactRow}>
        <Text>{data.personalInfo.email}</Text>
        {data.personalInfo.phone && <Text>| {data.personalInfo.phone}</Text>}
        {data.personalInfo.address && <Text>| {data.personalInfo.address}</Text>}
        {data.personalInfo.portfolio && <Text>| {data.personalInfo.portfolio}</Text>}
      </View>

      {data.personalInfo.summary && (
        <View style={ProfessionalStyles.section}>
          <Text style={ProfessionalStyles.text}>{data.personalInfo.summary}</Text>
        </View>
      )}

      {data.experience.length > 0 && (
        <View style={ProfessionalStyles.section}>
          <Text style={ProfessionalStyles.heading}>Experience</Text>
          {data.experience.map((exp, i) => (
            <View key={i} style={{ marginBottom: 6 }}>
              <View style={ProfessionalStyles.row}>
                <Text style={ProfessionalStyles.bold}>{exp.title}</Text>
                <Text style={ProfessionalStyles.bold}>{exp.startDate} - {exp.endDate}</Text>
              </View>
              <Text style={{ fontStyle: 'italic', marginBottom: 2 }}>{exp.company} {exp.location ? `, ${exp.location}` : ''}</Text>
              {exp.description && <Text style={ProfessionalStyles.text}>{exp.description}</Text>}
            </View>
          ))}
        </View>
      )}

      {data.education.length > 0 && (
        <View style={ProfessionalStyles.section}>
          <Text style={ProfessionalStyles.heading}>Education</Text>
          {data.education.map((edu, i) => (
            <View key={i} style={{ marginBottom: 6 }}>
              <View style={ProfessionalStyles.row}>
                <Text style={ProfessionalStyles.bold}>{edu.institution}</Text>
                <Text style={ProfessionalStyles.bold}>{edu.startDate} - {edu.endDate}</Text>
              </View>
              <Text style={ProfessionalStyles.text}>{edu.degree} in {edu.fieldOfStudy}</Text>
            </View>
          ))}
        </View>
      )}

      {data.projects && data.projects.length > 0 && (
        <View style={ProfessionalStyles.section}>
          <Text style={ProfessionalStyles.heading}>Projects</Text>
          {data.projects.map((proj, i) => (
            <View key={i} style={{ marginBottom: 6 }}>
              <View style={ProfessionalStyles.row}>
                <Text style={ProfessionalStyles.bold}>{proj.title}</Text>
                {proj.link && <Text style={{ fontSize: 8 }}>{proj.link}</Text>}
              </View>
              {proj.description && <Text style={ProfessionalStyles.text}>{proj.description}</Text>}
            </View>
          ))}
        </View>
      )}

      {data.skills.length > 0 && (
        <View style={ProfessionalStyles.section}>
          <Text style={ProfessionalStyles.heading}>Skills</Text>
          <Text style={ProfessionalStyles.text}>{data.skills.join(', ')}</Text>
        </View>
      )}

      {data.languages && data.languages.length > 0 && (
        <View style={ProfessionalStyles.section}>
          <Text style={ProfessionalStyles.heading}>Languages</Text>
          <Text style={ProfessionalStyles.text}>
            {data.languages.map(l => `${l.name} ${l.proficiency ? `(${l.proficiency})` : ''}`).join(', ')}
          </Text>
        </View>
      )}
    </Page>
  </Document>
);

const MinimalistStyles = StyleSheet.create({
  page: { padding: 50, fontSize: 10, fontFamily: 'Helvetica', color: '#333' },
  header: { fontSize: 20, color: '#000', marginBottom: 10, letterSpacing: 2 },
  contact: { fontSize: 8, color: '#888', marginBottom: 20, lineHeight: 1.5 },
  heading: { fontSize: 10, color: '#000', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10, marginTop: 20 },
  section: { marginBottom: 15 },
  row: { flexDirection: 'row', marginBottom: 2 },
  title: { width: '25%', fontSize: 9, color: '#888' },
  content: { width: '75%' },
  bold: { fontWeight: 'bold', color: '#000' },
  text: { marginBottom: 4, lineHeight: 1.5 },
});

export const MinimalistTemplate = ({ data }: { data: ResumeData }) => (
  <Document>
    <Page size="A4" style={MinimalistStyles.page}>
      <Text style={MinimalistStyles.header}>{data.personalInfo.fullName || 'Name'}</Text>
      <Text style={MinimalistStyles.contact}>
        {data.personalInfo.email}
        {data.personalInfo.phone && `\n${data.personalInfo.phone}`}
        {data.personalInfo.portfolio && `\n${data.personalInfo.portfolio}`}
      </Text>

      {data.personalInfo.summary && (
        <View style={MinimalistStyles.section}>
          <View style={MinimalistStyles.row}>
            <Text style={MinimalistStyles.title}>PROFILE</Text>
            <View style={MinimalistStyles.content}>
              <Text style={MinimalistStyles.text}>{data.personalInfo.summary}</Text>
            </View>
          </View>
        </View>
      )}

      {data.experience.length > 0 && (
        <View style={MinimalistStyles.section}>
          <View style={MinimalistStyles.row}>
            <Text style={MinimalistStyles.title}>EXPERIENCE</Text>
            <View style={MinimalistStyles.content}>
              {data.experience.map((exp, i) => (
                <View key={i} style={{ marginBottom: 10 }}>
                  <Text style={MinimalistStyles.bold}>{exp.title}</Text>
                  <Text style={{ fontSize: 9, color: '#666', marginBottom: 2 }}>{exp.company} | {exp.startDate} - {exp.endDate}</Text>
                  {exp.description && <Text style={MinimalistStyles.text}>{exp.description}</Text>}
                </View>
              ))}
            </View>
          </View>
        </View>
      )}

      {data.education.length > 0 && (
        <View style={MinimalistStyles.section}>
          <View style={MinimalistStyles.row}>
            <Text style={MinimalistStyles.title}>EDUCATION</Text>
            <View style={MinimalistStyles.content}>
              {data.education.map((edu, i) => (
                <View key={i} style={{ marginBottom: 8 }}>
                  <Text style={MinimalistStyles.bold}>{edu.institution}</Text>
                  <Text style={MinimalistStyles.text}>{edu.degree} in {edu.fieldOfStudy} | {edu.startDate} - {edu.endDate}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      )}

      {data.projects && data.projects.length > 0 && (
        <View style={MinimalistStyles.section}>
          <View style={MinimalistStyles.row}>
            <Text style={MinimalistStyles.title}>PROJECTS</Text>
            <View style={MinimalistStyles.content}>
              {data.projects.map((proj, i) => (
                <View key={i} style={{ marginBottom: 8 }}>
                  <Text style={MinimalistStyles.bold}>{proj.title}</Text>
                  {proj.description && <Text style={MinimalistStyles.text}>{proj.description}</Text>}
                </View>
              ))}
            </View>
          </View>
        </View>
      )}

      {(data.skills.length > 0 || (data.languages && data.languages.length > 0)) && (
        <View style={MinimalistStyles.section}>
          <View style={MinimalistStyles.row}>
            <Text style={MinimalistStyles.title}>ADDITIONAL</Text>
            <View style={MinimalistStyles.content}>
              {data.skills.length > 0 && (
                <Text style={MinimalistStyles.text}><Text style={MinimalistStyles.bold}>Skills: </Text>{data.skills.join(', ')}</Text>
              )}
              {data.languages && data.languages.length > 0 && (
                <Text style={MinimalistStyles.text}>
                  <Text style={MinimalistStyles.bold}>Languages: </Text>
                  {data.languages.map(l => `${l.name} ${l.proficiency ? `(${l.proficiency})` : ''}`).join(', ')}
                </Text>
              )}
            </View>
          </View>
        </View>
      )}
    </Page>
  </Document>
);
