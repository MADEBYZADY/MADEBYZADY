FOLDERS_ORDERED = [
    "ABOUT ZADY",
    "PERSONAL WORK",
    "COMMS & COLLABS",
    "PHOTOGRAPHY",
    "PSYAMP",
    "LOGOS",
    "ACCOUNTS",
    "ARTIMÖRA",
    "SUPPORT ZADY",
]
SUBFOLDER_ORDER = {
    "PHOTOGRAPHY": ["BP25", "IDCASH LISTENING PARTY", "KYOTO MAY 26", "FEITH SEPT 25"],
}
FOLDER_DESCRIPTIONS = {
    "ACCOUNTS": "ALL MY LINKS.",
    "PERSONAL WORK": "MY OWN PROJECTS.", 
    "LOGOS": "LOGO DESIGNS.",
    "COMMS & COLLABS": "CLIENT WORK, COMMISSIONS & COLLABORATIVE PROJECTS.",
    "PHOTOGRAPHY": "PHOTOS I TOOK.",
    "BP25": "BEACH, PLEASE! FESTIVAL 2025",
    "IDCASH LISTENING PARTY": "IDCASH ALBUM LISTENING PARTY @ CARREFOUR ORHIDEEA, 28TH MAY 2026",
    "KYOTO MAY 26": "KYOTO PERFORMANCE @ TITTA POP-UP & PARTY, NAIS SPACE, 9TH MAY 2026",
    "FEITH SEPT 25": "FEITH BRAND POP-UP @ PIUA STUDIO, 12TH SEPTEMBER 2026"
}

import os, re, json
try:
    from PIL import Image
    import natsort
except:
    print('stai ca iti lipseste perna')
    os.system('pip install pillow')
    os.system('pip install natsort')
    os.system('start "" https://i.ibb.co/HTXTxmDP/Untitled.jpg')
    exit()

link_store = {}
desktop_folders = []

# se sterg toate iconurile generate ca nu stiu care sunt actualizate
icons_dir = "virtual_desktop/_icons"
if os.path.exists(icons_dir):
    for file in os.listdir(icons_dir):
        file_path = os.path.join(icons_dir, file)
        try:
            if os.path.isfile(file_path):
                os.unlink(file_path)
        except Exception as e:
            print(f"Error deleting {file_path}: {e}")


handmade_icons_dir = "handmade"
icons_dir = "virtual_desktop/_icons"
if not os.path.exists(icons_dir):
    os.makedirs(icons_dir)

for icon_file in os.listdir(handmade_icons_dir):
    if 1:#icon_file.endswith('.ico'):
        src = os.path.join(handmade_icons_dir, icon_file)
        dst = os.path.join(icons_dir, icon_file)
        if os.path.exists(src):
            with open(src, 'rb') as fsrc:
                with open(dst, 'wb') as fdst:
                    fdst.write(fsrc.read())

for folder_name in FOLDERS_ORDERED: #os.listdir("virtual_desktop"):
    if folder_name.startswith("_"):
        continue

    folder_path = os.path.join("virtual_desktop", folder_name)
    if not os.path.isdir(folder_path):
        desktop_folders.append({'name': folder_name})
        continue

    files = []
    folder_entries = os.listdir(folder_path)
    if folder_name in SUBFOLDER_ORDER:
        order = SUBFOLDER_ORDER[folder_name]
        folder_entries = sorted(
            folder_entries,
            key=lambda x: order.index(x) if x in order else len(order)
        )
    for filename in folder_entries:
        if os.path.isfile(os.path.join(folder_path, filename)):
            if folder_name == "ACCOUNTS":
                with open(os.path.join(folder_path, filename), "r", encoding="utf-8") as f:
                    content = [x.strip() for x in f.readlines()]
                filename = filename.removesuffix(".txt") + ".url"
                link_store[filename.split(' - ', 1)[-1]] = content[0]
                if len(content) == 1:
                    content.append(filename.split(' - ', 1)[-1].split(' ZADY')[0].removesuffix('.url'))
                if os.path.exists(os.path.join("virtual_desktop", "_icons", f"{content[1]}.ico")):
                    img = Image.open(os.path.join("virtual_desktop", "_icons", f"{content[1]}.ico"))
                    img = Image.open(img_path)
                    img = img.resize((32, 32), Image.Resampling.BICUBIC)
                    img.save(os.path.join("virtual_desktop", "_icons", f"{safe_icon_name}.png"), format='png')
                else:
                    with open(os.path.join("virtual_desktop", "_icons", f"{content[1]}.png"), 'rb') as fsrc:
                        with open(os.path.join("virtual_desktop", "_icons", f"{filename}.png"), 'wb') as fdst:
                            fdst.write(fsrc.read())
                files.append(filename)
            else:
                safe_icon_name = re.sub(r"['\"]", "_", filename)
                icon_path = os.path.join("virtual_desktop", "_icons", f"{safe_icon_name}.png")
                if not os.path.exists(icon_path):
                    try:
                        img_path = os.path.join(folder_path, filename)
                        img = Image.open(img_path)
                        img = img.resize((32, 32), Image.Resampling.BICUBIC)
                        img.save(icon_path, format='png')
                        files.append(filename)
                        print(f"am generat icon pentru {filename}")
                    except Exception as e:
                        if filename.endswith('.html'):
                            filename = filename.strip(".html") + ".mp4"
                        files.append(f"*{filename}")
                        print(f"eroare la generarea iconului pentru *{filename}, {e}")
                else:
                    files.append(filename)
        else:
            #lenea, copypaste, nu-i frumos si nici sanatos
            #pe viitor se curata
            files.append(filename)
            nfiles = []
            for sfilename in os.listdir(os.path.join(folder_path, filename)):
                if os.path.isfile(os.path.join(os.path.join(folder_path, filename), sfilename)):
                    icon_path = os.path.join("virtual_desktop", "_icons", f"{sfilename}.png")
                    if not os.path.exists(icon_path):
                        try:    
                            img_path = os.path.join(os.path.join(folder_path, filename), sfilename)
                            img = Image.open(img_path)
                            img = img.resize((32, 32), Image.Resampling.BICUBIC)
                            img.save(icon_path, format='png')
                            nfiles.append(sfilename)
                            print(f"am generat icon pentru {sfilename}")
                        except Exception as e:
                            if sfilename.endswith('.html'):
                                sfilename = sfilename.strip(".html") + ".mp4"
                            nfiles.append(f"*{sfilename}")
                            print(f"eroare la generarea iconului pentru *{sfilename}, {e}")
                    else:
                        nfiles.append(sfilename)
            sfolder_config = {
                "name": filename,
                "parent": folder_name,
                "onDesktop": False,
                "description": FOLDER_DESCRIPTIONS.get(filename, ""),
                "files": natsort.natsorted(nfiles)
            }
            print(sfolder_config)
            desktop_folders.append(sfolder_config)

    folder_config = {
        "name": folder_name,
        "description": FOLDER_DESCRIPTIONS.get(folder_name, ""),
        "files": sorted(files, key=lambda x: (float(x.split(' - ')[0].strip('*')) - (1 if float(x.split(' - ')[0].strip('*')) % 1 != 0 and folder_name != 'ACCOUNTS' else 0)) if ' - ' in x else 0, reverse=folder_name != 'ACCOUNTS')
    }
    print(folder_config)
    
    desktop_folders.append(folder_config)

#desktop_folders.append({'name':'SUPPORT ZADY'})

# Write config
with open("script.js", "r", encoding="utf-8") as f:
    content = f.read()

with open("script.js", "w", encoding="utf-8") as f:
    f.write("const LINK_STORE = ")
    f.write(json.dumps(link_store))
    f.write(";\n\n")
    f.write("const DESKTOP_FOLDERS = ")
    f.write(json.dumps(desktop_folders))
    f.write(";\n\n")
    f.write("class Folder" + content.split("class Folder", 1)[-1])
