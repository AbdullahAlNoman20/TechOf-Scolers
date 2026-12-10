export const ROLES={SUPER:'super',ADMIN:'admin',TEACHER:'teacher',SUPPORT:'support',STUDENT:'student'}
export const ROLE_LABELS={super:'Super Admin',admin:'Admin',teacher:'Course Teacher',support:'Support Instructor',student:'Student'}
export const ROLE_HOME=Object.fromEntries(Object.values(ROLES).map(r=>[r,`/app/${r}/dashboard`]))
export const DEMO_PASSWORD='Demo@123'
export const COLORS={navy:'#0B3A7A',brand:'#1456A8',teal:'#1A8F94',gold:'#F2B233'}
