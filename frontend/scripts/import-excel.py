"""Import the owner's downloaded workbook locally. Does not upload or modify it."""
import json,sys
from pathlib import Path
from datetime import date,datetime
import openpyxl
if len(sys.argv)!=2:
    sys.exit('Usage: py scripts/import-excel.py "Membership Database.xlsx"')
src=Path(sys.argv[1]);out=Path(__file__).resolve().parents[1]/'private'/'workbook.json'
wb=openpyxl.load_workbook(src,read_only=True,data_only=True)
names=['会员资料库(Admin Only)','学会活动资料库(Admin Only)','整合文凭系统(Admin Only)','25/26文凭系统(Admin Only)','24/25文凭系统(Admin Only)','23/24文凭系统(Admin Only)','<22/23文凭系统(Admin Only)']
def cell(v):
    if isinstance(v,(datetime,date)): return v.strftime('%Y-%m-%d')
    return '' if v is None else str(v)
result={}
for name in names:
    # Excel cannot contain "/" in tab names. Google export may replace it with another character.
    aliases=[name,name.replace('/','_'),name.replace('/','-'),name.replace('/','')]
    found=next((x for x in aliases if x in wb.sheetnames),None)
    if not found and name[:2].isdigit() or not found and name.startswith('<'):
        candidates=[s for s in wb.sheetnames if '文凭系统' in s and s.replace('/','').replace('-','').replace('_','').startswith(name.replace('/','').split('文凭系统')[0])]
        if len(candidates)==1:found=candidates[0]
    if found:
        result[name]=[[cell(v) for v in row] for row in wb[found].iter_rows(values_only=True,max_col=21)]
        print(name, len(result[name]), 'rows')
for name in names[:3]:
    if name not in result:sys.exit('Missing required sheet: '+name+' (actual names: '+str(wb.sheetnames)+')')
out.parent.mkdir(parents=True,exist_ok=True)
out.write_text(json.dumps(result,ensure_ascii=False),encoding='utf-8')
print('Saved private/workbook.json; set source to excel in private/config.json. Do not push it to GitHub.')
