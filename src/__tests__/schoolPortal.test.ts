import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { schoolInfo } from '../data/school';
import { classStrengths, totalGradeLevels, totalStudents } from '../data/students';
import { facultyDepartments, staffMembers, totalStaffCount } from '../data/faculty';
import { galleryCategories, galleryItems } from '../data/gallery';
import { studentProjects } from '../data/projects';
import { translations } from '../data/translations';

const projectRoot = process.cwd();
const publicDir = path.join(projectRoot, 'public');

describe('School Data Integrity', () => {
  it('matches verified school identity and DISE code', () => {
    expect(schoolInfo.name).toBe('A.V.N (V) M.C.H. School');
    expect(schoolInfo.diseCode).toBe('28111990656');
    expect(schoolInfo.headmaster.name).toBe('Sri A.V. Murali Krishna');
    expect(schoolInfo.classesOffered).toBe('VI to X');
  });

  it('dynamically calculates 480 total students across 5 classes', () => {
    expect(totalGradeLevels).toBe(5);
    expect(totalStudents).toBe(480);
    const sum = classStrengths.reduce((acc, c) => acc + c.students, 0);
    expect(sum).toBe(480);
    expect(classStrengths.find((c) => c.className === 'Class X')?.students).toBe(119);
  });

  it('contains all 31 sequential staff members with unique IDs and verified VT photos', () => {
    expect(totalStaffCount).toBe(31);
    expect(staffMembers).toHaveLength(31);
    const ids = new Set(staffMembers.map((s) => s.id));
    expect(ids.size).toBe(31);

    staffMembers.forEach((member, idx) => {
      expect(member.serialNo).toBe(idx + 1);
      if (member.photoUrl) {
        const assetPath = path.join(publicDir, member.photoUrl.replace(/^\/+/, ''));
        expect(fs.existsSync(assetPath)).toBe(true);
      }
    });

    const sharmila = staffMembers.find((s) => s.id === 'staff-27');
    const mallika = staffMembers.find((s) => s.id === 'staff-26');
    const saiKrishna = staffMembers.find((s) => s.id === 'staff-28');

    expect(sharmila?.name).toBe('B. Sharmila');
    expect(sharmila?.designation).toBe('Electronics VT');
    expect(mallika?.name).toBe('M. Mallika');
    expect(mallika?.designation).toBe('Health Care VT');
    expect(saiKrishna?.name).toBe('G. Sai Krishna');
    expect(saiKrishna?.designation).toBe('IT/ITES VT');
    expect(facultyDepartments).toHaveLength(13);
  });
});

describe('Gallery, Projects & Bilingual Parity', () => {
  it('includes all 19 authentic gallery photos with Main Building first and existing files', () => {
    expect(galleryCategories).toHaveLength(15);
    expect(galleryItems).toHaveLength(19);
    expect(galleryItems[0].id).toBe('photo-01-main-building');

    for (const item of galleryItems) {
      expect(item.isAuthentic).toBe(true);
      const assetPath = path.join(publicDir, item.image.replace(/^\/+/, ''));
      expect(fs.existsSync(assetPath)).toBe(true);
    }
  });

  it('includes AVN Digital Campus student project with existing thumbnail', () => {
    expect(studentProjects.length).toBeGreaterThanOrEqual(1);
    const avn = studentProjects.find((p) => p.id === 'avn-digital-campus');
    expect(avn?.title.en).toBe('AVN Digital Campus');
    expect(avn?.isITVocationalProject).toBe(true);
    const assetPath = path.join(publicDir, avn!.thumbnail.replace(/^\/+/, ''));
    expect(fs.existsSync(assetPath)).toBe(true);
  });

  it('keeps English and Telugu top-level translation sections aligned', () => {
    expect(Object.keys(translations.en).sort()).toEqual(Object.keys(translations.te).sort());
  });
});

describe('Deployment & SEO Configuration Files', () => {
  it('has valid Vercel, Netlify, robots.txt, and sitemap.xml assets', () => {
    expect(fs.existsSync(path.join(projectRoot, 'vercel.json'))).toBe(true);
    expect(fs.existsSync(path.join(projectRoot, 'netlify.toml'))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, '_redirects'))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, 'robots.txt'))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, 'sitemap.xml'))).toBe(true);

    const vercel = JSON.parse(fs.readFileSync(path.join(projectRoot, 'vercel.json'), 'utf8'));
    expect(vercel.buildCommand).toBe('npm run build');
    expect(vercel.outputDirectory).toBe('dist');
  });
});
