# <span style="color:#0f172a">Linux Operating Systems</span>
# <span style="color:#1d4ed8">Chapters 1–4 · Revision Notes</span>

**Jamhuriya University of Science and Technology**  
Principles of Linux Operating Systems · concise revision, not a second set of lectures

| Chapter | Focus |
|---|---|
| [Chapter 1](#chapter-1) | What Linux is, Ubuntu, and the first virtual machine |
| [Chapter 2](#chapter-2) | The shell, the directory tree, and files |
| [Chapter 3](#chapter-3) | Text, search, archives, editors, and links |
| [Chapter 4](#chapter-4) | Processes, services, logs, and a clean shutdown |
| [Quick revision](#quick-revision-summary) | One-page recall for all four chapters |

---

<a id="chapter-1"></a>
# <span style="color:#1d4ed8">📘 Chapter 1 — Introduction to Linux and Ubuntu</span>

> 🟦 **Chapter 1 Overview**
> What an operating system is, what “Linux” actually names, why Ubuntu is the lab system, and how to install it without touching Windows.

## The operating system

- 📝 **Operating system:** the manager between programs and hardware. Programs ask the OS; they do not drive the disk or keyboard themselves.
- 🚀 **Five jobs:** share the **CPU**, manage **memory**, manage **files**, control **hardware** through **drivers**, and provide a **user interface** (desktop or command line).
- 💡 If the OS is not running, the machine is only hardware.
- ✅ **Four types:** **desktop** (Ubuntu on a laptop), **server** (Ubuntu Server), **mobile** (Android, a Linux kernel), **embedded** (routers, TVs, cars — often a small Linux).

## Kernel, distribution, desktop

- 📝 **Kernel:** the core that talks to hardware. Linux, strictly, is this kernel (Linus Torvalds, 1991). Check it with `uname -r`.
- 📝 **Distribution:** kernel + tools + programs + installer. Ubuntu, Debian, Fedora, and Mint are distributions.
- 📝 **Desktop:** the optional graphical layer. **GNOME** on Ubuntu Desktop. Ubuntu Server has none.
- 💡 Engine = kernel. Whole car = distribution. Dashboard = desktop.
- 🚀 **GNU** supplied the free compiler, shell, and basic commands. A usable system needs those around the kernel. Linux follows Unix ideas and contains **no Unix code**.

## The short history

- **Unix** (Bell Labs): files, processes, pipes, users, permissions.
- **GNU Project** (1983): free tools and the **GPL**.
- **Linux kernel** (1991): Torvalds, for a PC, because a practical Unix was not available on ordinary x86 machines.
- **Debian** (Ian Murdock): community distribution, careful about free software.
- **Ubuntu** (Mark Shuttleworth, 2004): Debian underneath, easier to install. Our lab system.
- 💡 Kernel **0.12** (1992) was the first kernel release under **GPL version 2**.

## Where the kernel sits

- 🚀 **Six areas:** hardware, processes, memory, files, networking, security.
- **Layers, bottom to top:** hardware → kernel → shell and tools → applications → optional desktop → user.
- Requests go down. Results come up.

## Distribution families

| Family | Packages | Tool | Examples |
|---|---|---|---|
| **Debian** | `.deb` | `apt` (`dpkg`) | Debian, Ubuntu, Mint, Raspbian |
| **Red Hat** | `.rpm` | `dnf` | Fedora, RHEL, CentOS, Rocky |
| **SUSE** | `rpm` | `zypper` | openSUSE, SLES |

- ⚠️ Same kernel idea, **different toolbox**. `yum` / `dnf` is Red Hat language. On Ubuntu, use **`apt`**. Do not mix them on one machine.
- ✅ **Grades:** **enterprise** = older, tested, long support (RHEL, about 10 years). **Consumer** = newer hardware and a shorter life (Fedora). **Experimental** = newest software, including bugs (Arch). Not for this lab.

## Ubuntu

- **Desktop** has GNOME. Open a terminal from Activities, or press **Ctrl+Alt+T**.
- **Server** has no desktop. You log in on a terminal, often over the network.
- Both share Debian, `apt`, and the kernel family.
- 🚀 A release every **six months**. A new **LTS** (Long-Term Support) every **two years**. LTS gets security updates for a long time (about **five years**).
- 📝 Version **YY.MM**. `19.04` = April 2019.
- ⚠️ Lab rule: an **LTS Desktop ISO from ubuntu.com**, not a six-month release and not a random blog.

## Why it matters

- No licence fee. Runs on old PCs and on servers. Settings and logs are **text**.
- Web servers, cloud VMs (AWS, Google, Azure), Android, every **TOP500** machine since **2017**, embedded devices, Raspberry Pi (**Raspbian**, Debian family).
- 💡 Figures to remember: **100%** of TOP500 since 2017; about **90%** of public cloud workload (2017 reports); about **68%** of website servers are Unix-type, mostly Linux. Home-PC share stays small.
- ⚠️ Not better at everything. Some Windows-only programs will not run. Some devices need extra drivers. The terminal feels strange at first.

## Windows, macOS, Ubuntu

- **Windows:** paid licence, most office PCs, separate from Unix, old `cmd` prompt.
- **macOS:** Apple hardware only. Unix underneath (BSD). `uname -s` prints **Darwin**.
- **Ubuntu:** free licence, many machines, Unix-like ideas with no Unix code, more time in **Bash**.
- 💡 macOS and Linux feel closer on the command line than either feels to old Windows `cmd`.

## Free software and licences

- 📝 **Free** means freedom, not a price of zero. “Free speech, not free beer.”
- **0** run it · **1** study and change it · **2** share copies · **3** share your changes.
- Freedoms **1** and **3** need the **source code**.

## The Week 1 lab

- ⚠️ Do **not** wipe the only Windows laptop. Run Ubuntu as a **guest**.
- **Host** = the real computer and the OS you booted first. Its kernel touches real hardware.
- **Hypervisor** = VirtualBox (also Xen and KVM). It shares CPU, RAM, and disk.
- **Guest** = Ubuntu, with its own kernel. Its disk is a file on the host (`.vdi`), but the guest calls it **`/dev/sda`**.
- Settings: Linux / Ubuntu (64-bit), about **2 CPUs**, **2048 MB** minimum or **4096 MB** if the host can spare it, **VDI**, dynamically allocated, about **40 GB**. Attach the ISO under Storage.
- ⚠️ “Erase disk” inside the VM erases the **virtual** disk. Read it twice anyway.
- Stuck on “remove installation medium”: remove the ISO in Storage, then press Enter.
- ✅ Snapshot after the first good boot: **`week1-clean`**.
- Prompt: `user@host:directory$`. **`$`** = normal user. **`#`** = root. We do not work as root.
- First five commands: `whoami`, `pwd`, `ls`, `cat /etc/os-release`, `uname -r`.
- 💡 `/etc/os-release` is the **distribution**. `uname -r` is the **kernel**. They are not the same fact.

## 🧪 Practice commands

> 🟦 Open a terminal with **Ctrl+Alt+T**. The prompt should end with `$`.

**Who you are, and which system this is**

```bash
whoami
pwd
ls
cat /etc/os-release
uname -s
uname -r
```

- 💡 `whoami` prints your username. `pwd` prints your home, such as `/home/student`.
- 💡 `uname -s` prints `Linux`. `uname -r` prints the kernel release, such as `6.8.0-85-generic`.
- 💡 `/etc/os-release` names the **distribution** (Ubuntu). That is a different fact from the kernel.

**The shell and the prompt**

```bash
echo $SHELL
echo $USER
echo $HOME
```

- 💡 `$SHELL` is `/bin/bash`. `$` at the end of the prompt means a normal user, not root.

### ✅ Must remember

- Kernel, distribution, and desktop are three different things.
- Ubuntu is Debian-family: `.deb` and `apt`. A `yum` command from the web is the wrong toolbox.
- Use an LTS Desktop image from ubuntu.com, inside VirtualBox, and keep the `week1-clean` snapshot.
- `$` means a normal user. The lab does not work as root.

### 🔑 Key terms

`operating system` · `kernel` · `distribution` · `desktop` · `GNOME` · `GNU` · `GPL` · `LTS` · `hypervisor` · `host` · `guest` · `snapshot`

### 📌 Chapter summary

An operating system manages the machine. Linux, strictly, is the kernel; Ubuntu is the distribution we install, with an optional GNOME desktop. Families share a kernel idea and not a package tool. The lab is an LTS Ubuntu guest in VirtualBox, snapshotted as `week1-clean`, used from a `$` prompt.

---

<a id="chapter-2"></a>
# <span style="color:#047857">📗 Chapter 2 — Architecture, the Shell, and Files</span>

> 🟩 **Chapter 2 Overview**
> How a command travels through the system, where files live, and how to move, copy, and delete them without a recycle bin.

## One command through the layers

- 🚀 **Bottom to top:** hardware → kernel → shell → utilities (`ls`, `cp`, `mkdir`) → applications → users.
- `ls /home`: you press Enter → **Bash** splits the line and finds `/usr/bin/ls` → `ls` asks the **kernel** → the kernel reads the disk through a driver → names come back up.
- The desktop is optional. Ubuntu Server has no GNOME and still has this path.
- 💡 In the VM, only the **host** kernel touches real hardware. The guest kernel sees virtual hardware and names its disk **`/dev/sda`**.

## One tree, no drive letters

| Path | What it holds |
|---|---|
| `/` | The root of the single tree |
| `/home` | One directory per user. This is what you back up |
| `/etc` | System settings, mostly plain text (`/etc/hostname`) |
| `/var` | Data that grows: logs, caches, queues |
| `/usr` | Installed programs (`/usr/bin`). On Ubuntu, `/bin` points here |
| `/tmp` | Scratch space, usually cleared at reboot |
| `/boot` | Kernel and startup files |
| `/dev` | Device files |

- 📝 **`/proc` and `/sys`** are built in memory by the kernel. They take no disk space and vanish at shutdown.
- `/proc/cpuinfo`, `/proc/meminfo`: CPU and memory. `/sys/class/net`: network devices, including `lo`.
- 💡 Even a USB stick appears somewhere under `/`. There is no `C:`.

## Terminal, Bash, history, Tab

- 📝 The **terminal** is the window. **Bash** is the shell inside it. `echo $SHELL` prints `/bin/bash`.
- Reuse a command: **Up/Down**, `history`, or **Ctrl+R**.
- History is saved to **`~/.bash_history`** when Bash **exits**.
- **Tab** completes one match. **Tab Tab** lists several. Tab also completes command names from **PATH**.
- ⚠️ Names are case-sensitive. If Tab does nothing, check the capitals.
- Each terminal is its own Bash, with its own current directory.

## How a command is read

- 🚀 Pattern: **command**, then **options**, then **arguments**. Example: `ls -lh /var`.
- Short options: one dash, one letter, can combine (`-la`).
- Long options: two dashes, one word, written separately (`--all`).
- ⚠️ `-all` is **not** `--all`. One dash means the letters `a`, `l`, `l`.
- **Help:** `command --help` (short), `man` (full page), `info` (longer GNU text), `help` for Bash built-ins.
- 💡 `man cd` fails because `cd` is part of Bash. Use **`help cd`**.
- Manual sections: **1** user commands, **5** file formats, **8** admin. `man 1 passwd` is the command; `man 5 passwd` is the file.
- Inside `man`: Space forward, `b` back, `/word` search, `n` next, `q` quit. `[ ]` in a synopsis means optional.

## Quotes and wildcards

- 📝 **Double quotes** keep spaces and still expand `$`. **Single quotes** keep the text exactly. A **backslash** protects the next character only.
- `touch new file` creates **two** files. `touch "new file"` creates **one**.
- Bash expands wildcards **before** the command runs: `*` any length, `?` one character, `[abc]` or `[0-9]` one from a set.
- ⚠️ `*` does not match hidden names. If nothing matches, the pattern is passed through unchanged.
- ⚠️ `rm * .txt` (with a space) is not `rm *.txt`. The space makes “everything” plus a file named `.txt`. Run `ls` with the pattern first.

## Variables and PATH

- `NAME=value` sets a variable. **No spaces** around `=`. `$NAME` reads it.
- `export` passes it to programs this shell starts. A value typed at the prompt dies when the window closes.
- Startup: `/etc/bash.bashrc`, then **`~/.bashrc`**.
- 🚀 **PATH** is a colon-separated list, searched **left to right**. Bash runs the **first** match. `ls` is `/usr/bin/ls`.
- ⚠️ The current directory is **not** on PATH. `sl` gives “command not found”.
- `~` is your home. `echo $HOME` and `echo $USER` are safer than typing `/home/student`.

## Paths and names

- **Absolute** path starts with `/` and means the same thing everywhere.
- **Relative** path starts from where you are. `../Downloads` is wrong if you are not in the right place.
- `.` = here. `..` = parent. The parent of `/` is `/`. `~` is expanded by Bash.
- `cd` alone, or `cd ~`, goes home. `cd -` goes back and prints the path. If lost: `cd`, then `pwd`.
- ⚠️ Forbidden in a name: `/` and an empty name. Do not start a name with `-`. Prefer letters, digits, `-`, `_`, and `.`.
- A leading **dot** hides a name. `ls -a` shows it. `Logo.png` and `logo.png` are different files.

## Looking and changing files

- `pwd` prints the full current path. `ls` lists names. `ls -a` adds hidden names. `ls -l` is one line each. `ls -h` prints sizes as K, M, G. Together: `ls -lah`.
- First character: **`d`** directory, **`-`** ordinary file.
- `touch` creates an empty file or updates its time. `mkdir -p` creates missing parents. `rmdir` removes a directory **only if it is empty**. `rmdir -p` also removes empty parents.
- `cp` keeps the original. `cp -r` copies a directory. `mv` renames or moves; one file remains. Both overwrite silently; **`-i`** makes them ask.
- ⚠️ **`rm` has no Trash.** `rm -i` asks. `rm -r` removes a directory tree. Avoid **`rm -rf`**.
- Before `rm`: `pwd`, then `ls` with the same pattern.

## 🧪 Practice commands

> 🟩 Work in `~/ch2lab`. These commands create that folder. They do not change system files.

**Build a small folder**

```bash
cd
mkdir -p ~/ch2lab/notes/week1
cd ~/ch2lab
pwd
touch readme.txt "week 3.txt"
echo "Linux lab" > readme.txt
ls
ls -lah
```

- 💡 `pwd` prints `/home/yourname/ch2lab`.
- 💡 The quotes make `week 3.txt` **one** file. Without them, `touch` would create two files.
- 💡 `>` writes the line into `readme.txt`. `ls -lah` shows sizes and hidden names.

**Move around the tree**

```bash
cd notes
pwd
cd ..
cd ~
pwd
cd -
ls /etc/hostname
cat /etc/hostname
cp /etc/hostname ~/ch2lab/hostname.bak
cat ~/ch2lab/hostname.bak
```

- 💡 `cd` with no path, or `cd ~`, goes home. `cd -` returns to the previous directory.
- 💡 `cp` keeps `/etc/hostname` and adds a copy named `hostname.bak`.

**Copy, rename, and remove only what you created**

```bash
cd ~/ch2lab
cp -r notes notes-copy
mv readme.txt notes/readme.txt
ls notes
ls *.txt
ls -a
rmdir notes-copy/week1
rmdir notes-copy
rm -i "week 3.txt"
```

- 💡 `cp -r` copies a directory. `mv` leaves one file, in the new place.
- 💡 `rmdir` works only when the directory is empty, so remove `week1` first.
- ⚠️ `rm -i` asks before it deletes. Type `y` only for `week 3.txt`. There is no Trash.

**Quotes, variables, and help**

```bash
echo $SHELL
echo "$HOME"
echo '$HOME'
NAME=JUST
echo "Hello $NAME"
echo 'Hello $NAME'
type ls
type cd
help cd
ls --help
```

- 💡 Double quotes expand `$HOME` and `$NAME`. Single quotes print the dollar sign as text.
- 💡 `type ls` says `ls` is `/usr/bin/ls`. `type cd` says `cd` is a shell builtin, so use `help cd`, not `man cd`.

**A live look at the kernel**

```bash
ls /proc
head -n 3 /proc/meminfo
ls /sys/class/net
```

- 💡 `/proc` and `/sys` are readable, but they are not stored on the disk.

### ✅ Must remember

- Bash finds programs through PATH, left to right, and does not look in the current directory.
- Quote names that contain spaces. Check a wildcard with `ls` before `rm`.
- `rm` does not use the Trash. `rmdir` refuses a directory that is not empty.
- `/proc` and `/sys` are live kernel views, not folders stored on disk.

### 🔑 Key terms

`Bash` · `PATH` · `absolute path` · `relative path` · `wildcard` · `man page` · `builtin` · `inode` is later · `FHS` · `pseudo-filesystem` · `~/.bashrc`

### 📌 Chapter summary

A command is split by Bash, found on PATH, and carried out by the kernel. The filesystem is one tree from `/`. You move with `pwd` and `cd`, look with `ls`, and change files with `touch`, `mkdir`, `cp`, `mv`, and a careful `rm`.

---

<a id="chapter-3"></a>
# <span style="color:#b45309">📙 Chapter 3 — Text, Search, Archives, Editors, Links</span>

> 🟨 **Chapter 3 Overview**
> How to read text, find it, reshape it with pipes, pack it, edit it in a terminal, and give a file a second name.

Work in **`~/linux-ch3-lab`** as a normal user. `>` replaces a file. `>>` adds to the end.

## Reading and describing files

- `cat` prints a whole short file. `cat -n` numbers lines. Several names are printed one after another.
- `less` pages both ways: Space, `b`, `/word`, `n`, `q`. `more` mostly goes forward.
- `head` and `tail` default to **10** lines. `head -n 2`, `tail -n 2`.
- 🚀 `tail -f` follows new lines. **Ctrl+C** stops it.
- 📝 `file` reads the contents and names the type. An extension can lie.
- `stat` shows size, **inode**, link count, and times. `ls -l` is the shorter view.
- **Metadata:** name, size, type, owner, permissions, access time, modification time, inode.

## Finding commands and files

- `command -v`, `which`: where a program file is. `whereis`: program and manual page. `type`: built-in, file, alias, or function.
- 💡 `which cd` may print nothing. `cd` is a **shell builtin**. `type cd` says so.
- 🚀 `find` walks the disk **now**. It can test name, type, size, and time. Quote patterns: `find . -name '*.log'`.
- `-name` is case-sensitive. `-iname` is not. `-type f` file, `-type d` directory.
- Size: `+` greater than, `-` less than. Units: `c` bytes, `k`, `M`, `G`. Tests on one `find` line must **all** be true.
- `locate` searches a **database**, so it is fast and can be stale. `sudo updatedb` refreshes it. A brand-new file is visible to `find` immediately and to `locate` only after the update.

## grep

- 📝 **grep** (Global Regular Expression Print) prints lines that match. Pattern first, then the file.
- `-n` line numbers, `-i` ignore case, `-v` lines that do **not** match, `-r` search a directory, `-R` also follow directory links.
- Put patterns in **single quotes**.
- ✅ Five symbols: `.` any one character · `*` the previous character, zero or more times · `^` start of line · `$` end of line · `[ ]` one character from a list (`gr[ae]y`, `[0-9]`).
- ⚠️ The `*` in grep is **not** the shell’s “any file name” star.

## Streams, redirection, pipes

- 🚀 **0** stdin (keyboard), **1** stdout (normal results), **2** stderr (errors).
- `>` creates or **replaces**. `>>` appends. `2>` sends errors aside. `2>/dev/null` throws them away.
- ⚠️ Do not hide stderr while you are still diagnosing. `>` can destroy a file immediately.
- `<` feeds a file as input and does not edit it. `wc -l file` prints the name; `wc -l < file` prints only the number.
- `|` passes **stdout** to the next command. It does not pass stderr, and it does not use a temporary file.
- `;` always runs the next command. `&&` only after success. `||` only after failure. These do **not** pass text.

## Small text tools

- `sort` is alphabetical unless **`-n`**. `-r` reverses. Text order puts `100` before `7`.
- `uniq` removes a repeat only when it is **next to** the same line. **`sort` first.** `-c` counts. `-d` shows only duplicates.
- `cut -d: -f1` keeps a field. `cut -c1-4` keeps characters. Wrong delimiter, no split.
- `paste` joins files line by line. Default separator is a tab. `-d,` uses a comma. `-s` puts one file on one row.
- `wc`: lines, words, bytes. `-l`, `-w`, `-c`. No option prints all three plus the name.
- `tr` translates, deletes (`-d`), or squeezes (`-s`) **characters**. It reads only stdin, so use `<` or `|`. It does not take a file name.

## Archives and compression

- 📝 **Archive** = many files in one file, names and structure kept (`tar`). **Compress** = fewer bytes, nothing lost (`gzip`, `bzip2`, `xz`).
- `tar`: `c` create, `x` extract, `t` list, `v` show names, `f` archive name comes **next**, `-C` extract into a directory.
- `z` gzip (`.tar.gz`), `j` bzip2 (`.tar.bz2`), `J` xz (`.tar.xz`). ⚠️ Capital **`J`** is xz. Small **`j`** is bzip2.
- List before you extract. Extract into an empty directory. `tar` can replace same-named files without asking.
- `gzip` replaces the original unless **`-k`**. `-9` is strongest and slowest. Do not gzip a directory; use `tar` with a compressor.
- **`zip -r`** bundles and compresses for Windows and macOS. `unzip -l` lists. `unzip -d` chooses the folder.

## nano and Vim

- **nano:** you can type at once. Footer `^` means Ctrl. **Ctrl+O** save, Enter confirms, **Ctrl+X** exit. Ctrl+W search, Ctrl+K cut a line, Ctrl+U paste, Alt+U undo.
- **Vim** starts in **Normal** mode. Keys are commands until you press **`i`**. **Esc** returns to Normal.
- `:w` save, `:q` quit, `:wq` save and quit, `:q!` quit and **discard**. Unsaved changes make `:q` fail (`E37`).
- 💡 On Ubuntu, `vi` opens this same editor. `vimtutor` is the practice lesson.
- ⚠️ If Vim seems to delete text, press Esc. Edit a copy, not the only copy of a system file.

## Links

- 📝 **Hard link:** another name for the **same inode** and the same data. `ln TARGET LINK`. `ls -li` shows one inode and a higher link count. Writing through either name changes both.
- A hard link is for a regular file on the **same filesystem**. It cannot point to a directory.
- 📝 **Symbolic link:** its own inode, storing a **path**. `ln -s TARGET LINK`. `ls -l` shows `l` and an arrow.
- ⚠️ Rename or remove the target and the symbolic link **dangles**. A relative target is resolved from the link’s own directory.
- A symbolic link may point to a directory or another filesystem.

## 🧪 Practice commands

> 🟨 Run this once. It builds `~/linux-ch3-lab`. Later commands assume you are inside that folder.

**Create the sample files**

```bash
mkdir -p ~/linux-ch3-lab/project/src
cd ~/linux-ch3-lab
printf 'Ali\nHodan\nYusuf\n' > names.txt
printf 'Mogadishu\nHargeisa\n' > cities.txt
printf 'Mogadishu\nGarowe\nMogadishu\n' >> cities.txt
printf 'INFO start\nERROR disk full\nWARN retry\nERROR login failed\n' > app.log
printf 'Linux tools help. Linux is useful.\n' > notes.txt
printf '42\n100\n7\n' > scores.txt
printf 'ali:student:bash\nhodan:student:sh\nyusuf:admin:bash\n' > users.txt
printf 'gray\ngrey\n' > words.txt
printf 'Linux project\n' > project/README.md
printf 'mode=practice\n' > project/config.txt
printf '# TODO: test\n' > project/src/app.py
seq 1 60 > long.txt
```

- ⚠️ The first `>` **replaces** `cities.txt`. The second line uses `>>`, so it **adds** three more lines. The file then has five lines, and Mogadishu appears three times.

**Read the files**

```bash
cat names.txt
cat -n project/README.md
head -n 2 names.txt
tail -n 2 names.txt
wc -w notes.txt
less long.txt
```

- 💡 `head -n 2` prints `Ali` and `Hodan`. `tail -n 2` prints `Hodan` and `Yusuf`.
- 💡 `wc -w notes.txt` prints `6`.
- 💡 In `less`: Space moves down, `b` moves up, `/word` searches, `q` quits.

**Sort, count, and cut**

```bash
sort scores.txt
sort -n scores.txt
sort -rn scores.txt
sort cities.txt | uniq
sort cities.txt | uniq -c
grep Mogadishu cities.txt | wc -l
cut -d: -f1 users.txt
cut -d: -f1,3 users.txt
cut -d: -f3 users.txt | sort | uniq -c
```

- 💡 Text sort of the scores is `100`, `42`, `7`. Numeric sort is `7`, `42`, `100`.
- 💡 `uniq` only drops a repeat that sits **next to** the same line, so `sort` comes first. The count is `1 Garowe`, `1 Hargeisa`, `3 Mogadishu`.
- 💡 `grep Mogadishu cities.txt | wc -l` prints `3`.
- 💡 Field 1 is the name. Field 3 counted is `2 bash` and `1 sh`.

**Search with grep**

```bash
grep -n ERROR app.log
grep -v ERROR app.log
grep 'failed$' app.log
grep -i error app.log | wc -l
grep 'gr[ae]y' words.txt
grep -rn TODO project
```

- 💡 `-n` shows ERROR on lines **2** and **4**. `-v` keeps `INFO start` and `WARN retry`.
- 💡 `'failed$'` matches only a line that **ends** with `failed`.
- 💡 `grep -rn TODO project` prints `project/src/app.py:1:# TODO: test`.
- 💡 `'gr[ae]y'` matches both `gray` and `grey`.

**One pipeline for the most common word**

```bash
tr -cs '[:alpha:]' '\n' < notes.txt | tr '[:upper:]' '[:lower:]' | sort | uniq -c | sort -nr | head -n 1
```

- 💡 The top line is `2 linux`. `tr` reads the file through `<`. It does not take a file name of its own.

**Pack the files, then link a name**

```bash
mkdir -p pack/out
tar -cvf pack/notes.tar names.txt notes.txt
tar -tf pack/notes.tar
tar -czvf pack/notes.tar.gz names.txt notes.txt
tar -tzvf pack/notes.tar.gz
tar -xzvf pack/notes.tar.gz -C pack/out
gzip -k notes.txt
gunzip -c notes.txt.gz
zip -r pack/lab.zip names.txt cities.txt
unzip -l pack/lab.zip
ln names.txt names-hard.txt
ls -li names.txt names-hard.txt
ln -s names.txt names-link.txt
ls -l names-link.txt
```

- 💡 `t` lists an archive. `z` makes `.tar.gz`. `-C pack/out` extracts into that folder.
- 💡 `gzip -k` keeps `notes.txt`. Without `-k`, gzip would replace it.
- 💡 `ls -li` shows the **same inode** for `names.txt` and `names-hard.txt`. `ls -l` shows `names-link.txt` with an arrow.

**Editors, on a copy**

```bash
cp project/README.md /tmp/readme-copy.md
nano /tmp/readme-copy.md
vim /tmp/readme-copy.md
```

- 💡 nano: type the line, **Ctrl+O**, Enter, **Ctrl+X**.
- 💡 Vim: press `i`, type, press **Esc**, then type `:wq` and Enter.

### ✅ Must remember

- `find` sees the disk now. `locate` sees the last database. `grep` sees the text inside.
- `>` replaces. A pipe carries stdout only. `uniq` needs `sort` first. `tr` has no file-name argument.
- `tar` archives. `z`, `j`, and `J` choose the compressor. `zip` is the file you send to Windows.
- A hard link shares the inode. A symbolic link stores a path and can break.

### 🔑 Key terms

`pager` · `inode` · `builtin` · `regex` · `stdout` · `stderr` · `pipe` · `archive` · `compression` · `Normal mode` · `hard link` · `symbolic link`

### 📌 Chapter summary

Read with `cat`, `less`, `head`, and `tail`. Find paths with `find` or `locate`, and lines with `grep`. Join small tools with pipes. Pack with `tar` or `zip`, edit with nano or Vim, and know whether a second name shares the data or only points at a path.

---

<a id="chapter-4"></a>
# <span style="color:#b91c1c">📕 Chapter 4 — Processes, Services, and the System</span>

> 🟥 **Chapter 4 Overview**
> Every running program is a process. Services are long-running processes managed by systemd. Read the facts and the logs before you stop anything.

## Processes and jobs

- 📝 A **process** is a running program. The kernel gives it a **PID**. The process that started it is the **PPID**.
- `echo $$` is the PID of **this shell**. `ps` is a different process, a child of that shell.
- **PID 1** is **systemd** (`/sbin/init`). Its parent is **0**, the kernel. **`[kthreadd]`** and other `[names]` are kernel threads, with no program file.
- `ps` is a **snapshot** of this terminal. `ps -f` adds user, PPID, and start time. `ps aux` is every process. `ps -ef` is the full list with parents. `pstree -p $$` draws your shell’s family.
- **STAT:** `R` running, `S` sleeping, `T` stopped, `Z` zombie. `+` means foreground.
- `ps aux --sort=-%mem` puts the largest memory users first. The minus sign reverses the sort.
- 🚀 **`top`** refreshes. Line 1: time, uptime, users, **load average**. `id` is idle CPU. **P** sort by CPU, **M** by memory, **k** signal, **r** renice, **q** quit. `top -u student` is only you.
- `command -v htop`: a path means it is installed. No path: use `top`. Do not install it in this chapter.
- A command with **`&`** is a **background** job. The shell prints `[job] PID` and returns the prompt. Without `&`, the terminal waits.
- **Ctrl+C** sends **SIGINT** and ends the foreground job. **Ctrl+Z** sends **SIGTSTP** and **stops** it. The PID remains.
- `jobs -l` lists this shell’s jobs. **`+`** is the current job. `bg %N` continues it in the background. `fg %N` brings it forward. No number means the `+` job.
- ⚠️ Job numbers belong to **one shell**. Another terminal’s `jobs` list is empty. Use the **PID** there.

## Signals and niceness

| No. | Name | Usual source | Meaning |
|---|---|---|---|
| **1** | SIGHUP | `kill -HUP`, or the terminal closes | Often “reload” or reopen files |
| **2** | SIGINT | Ctrl+C | Interrupt |
| **9** | SIGKILL | `kill -9` | End now. No save, no cleanup |
| **15** | SIGTERM | `kill PID` | Please finish. Can save first |

- `kill -l` lists names. `kill -l 15` prints `TERM`.
- ✅ **TERM first.** Wait. `ps -p PID`. Only then **`kill -9`**. Check the PID immediately before you send it. PIDs are reused.
- `pgrep -a name` looks and does not signal. `pkill` matches **part** of a name. `killall` matches the **exact** name.
- ⚠️ On a shared machine: `pgrep -a` first, then `pkill -u student name`. If two processes share a name, kill one **PID**.
- 📝 **Niceness** is −20 to **19**. Higher is **kinder**. New processes start at **0**. `nice` with no arguments prints the current value.
- `nice -n 10 command` starts it kinder. A normal user **cannot** set a negative value.
- `renice -n N -p PID` changes a process that is **already running**. You may make your own process kinder. Making it greedier needs **sudo**. `top` then `r` does the same from the live view.

## Facts about the machine

- `uname -r` kernel release, `-m` architecture (`x86_64`), `-n` hostname, `-a` everything.
- `hostnamectl` adds the OS, chassis, and virtualization. `oracle` and VirtualBox mean this is a VM. Changing the name needs sudo; this week we only read it.
- `uptime` shows time, uptime, users, and load for **1, 5, and 15 minutes**. `uptime -p` is words. `uptime -s` is when it booted.
- 💡 Compare load with **`nproc`**. Load near the CPU count means the processors are busy. A VM shows the CPUs you gave it, not every core of the host. `lscpu` is the full CPU summary.
- `free -h`: read **available**, not **free**. Spare RAM used as cache is given back when programs need it. `-m` is MiB. `-s 2` repeats every 2 seconds. Ctrl+C stops it.
- `lsblk -e 7` lists disks and hides loop devices. `-d` is whole disks only. `sda` is the virtual disk. `sr0` is the virtual CD. Partitions and mounting come later.
- 🚀 Many of these tools only read **`/proc`**: `cpuinfo`, `meminfo`, `uptime`, `loadavg`, and `/proc/PID/` (`status`, `comm`, `cmdline`). Files there can show size 0 and still be full of text.
- `/sys` is the kernel’s view of devices, for example `/sys/class/net`.

## Services

- 📝 A **service** runs in the background for a long time (cron, logging, SSH). **systemd**, PID 1, starts them from **unit files** ending in `.service`. Read unit files with `systemctl cat`. Do not edit them this week.
- `systemctl status cron` is the first question: loaded, **enabled** or not, **active** or not, Main PID, last log lines.
- `is-active` = running now. `is-enabled` = starts at boot.
- 🚀 **`start` / `stop` / `restart`** act **now** and need **sudo**. No output usually means success. Check with `is-active`. `restart` creates a **new PID**.
- **`reload`** asks the same process to reread its config. Not every service can. cron cannot; use `restart`. `reload-or-restart` reloads if possible, otherwise restarts.
- **`enable` / `disable`** change the **next boot** and leave the running process alone, unless you add **`--now`**.
- `systemctl list-units --type=service --state=running` or `--state=failed`.

## Logs and shutdown

- `journalctl` reads systemd’s journal, oldest first, in a pager. Add `sudo` if permissions are refused.
- `-n N` last lines, `-b` this boot, `-p err` errors, `-u UNIT` one service, `--since "1 hour ago"`, `-e` jump to the end, `-x` explanations, `-f` follow (Ctrl+C stops).
- `logger "message"` writes a test line you can watch with `journalctl -f`.
- Text logs in **`/var/log`**: `syslog` general, `auth.log` logins and sudo, `kern.log` kernel. Read them with `less` and `tail -f`.
- `grep sudo /var/log/auth.log` and `journalctl _COMM=sudo` show the same kind of event. `last` shows logins and reboots.
- `dmesg` is the kernel’s own messages. On Ubuntu it needs **sudo**. `journalctl -k -b` is the same story from the journal.
- ✅ A misbehaving service: **`systemctl status` → `journalctl -u` → the files in `/etc`**. For SSH, `sshd -t` checks the config before a restart. No output means the file is acceptable.
- ✅ A slow machine: **`uptime` (against `nproc`) → `free -h` → `top`**, then wait, `renice`, or kill with **TERM**.
- ⚠️ Shut down from inside Linux: `sudo shutdown`, `sudo reboot`, `sudo poweroff`. `shutdown -r +5` reboots in five minutes. `shutdown -c` cancels. VirtualBox **Power off** is like pulling the plug.
- ⚠️ Snapshot the VM before a boot experiment.

## 🧪 Practice commands

> 🟥 Use `sleep` for the process practice. Do not run `shutdown` until you are ready to leave the machine.

**See your own processes**

```bash
echo $$
ps
ps -f
ps -p 1 -o pid,comm
ps aux | head
pstree -p $$
```

- 💡 `echo $$` is this shell’s PID. `ps -f` adds the PPID. PID **1** is `systemd`.
- 💡 `ps aux | head` shows the busiest heading and a few processes. `q` is not needed here. `head` stops the list.

**A background job, then a polite stop**

```bash
sleep 300 &
jobs -l
pgrep -a sleep
ps -p PID -o pid,ppid,stat,cmd
kill PID
jobs
ps -p PID
```

- 💡 Replace `PID` with the number `jobs -l` printed. `STAT` shows `S` while `sleep` is waiting.
- 💡 `kill PID` sends **SIGTERM** (15). After it exits, `jobs` is empty and `ps -p PID` prints only the heading.
- ⚠️ If `ps -p` still shows the process, then use `kill -9 PID`. Check the number again before you do.

**Niceness**

```bash
nice
nice -n 10 sleep 300 &
ps -o pid,ni,comm
renice -n 15 -p PID
ps -o pid,ni,comm -p PID
kill PID
```

- 💡 `nice` alone prints `0`. The new `sleep` shows `NI` **10**. `renice -n 15` makes it kinder still.
- ⚠️ `renice -n 5` on your own process fails with **Permission denied**. A normal user cannot make a process greedier.

**Facts before you act**

```bash
uname -r
uname -m
hostnamectl
uptime
uptime -p
nproc
free -h
lscpu | head
lsblk -e 7
head -n 3 /proc/meminfo
cat /proc/1/comm
```

- 💡 Compare the load averages from `uptime` with the number from `nproc`.
- 💡 In `free -h`, read the **available** column.
- 💡 `lsblk -e 7` shows the virtual disk (`sda`) and the virtual CD (`sr0`). `cat /proc/1/comm` prints `systemd`.

**A service, read first**

```bash
systemctl status cron
systemctl is-active cron
systemctl is-enabled cron
systemctl show -p MainPID cron
journalctl -u cron -n 5
logger "chapter 4 practice"
journalctl -n 3
```

- 💡 `is-active` prints `active` while cron is running. `is-enabled` says whether it starts at boot.
- 💡 `journalctl -u cron -n 5` is the longer story after `systemctl status`.
- 💡 `logger` writes one test line. `journalctl -n 3` should show it near the end.

**Stop cron, then start it again**

```bash
sudo systemctl stop cron
systemctl is-active cron
sudo systemctl start cron
systemctl is-active cron
```

- 💡 After `stop`, the answer is `inactive`. After `start`, it is `active` again.
- ⚠️ Leave cron **active** when you finish. `stop` is for now. It is not `disable`.

**Only when you are leaving**

```bash
sudo shutdown -r +5 "End of lab"
sudo shutdown -c
```

- 💡 The first line schedules a reboot in five minutes. `shutdown -c` cancels it.
- ⚠️ Do not power off the VirtualBox window. That is like pulling the plug.

### ✅ Must remember

- TERM first, KILL last. Confirm the PID. Job numbers do not cross terminals.
- Higher niceness is kinder. You can raise it. Lowering it needs sudo.
- `stop` is now. `disable` is next boot. `free`’s useful column is **available**.
- Read status and the journal before you restart. Shut down with `shutdown`, not by powering off the VM window.

### 🔑 Key terms

`PID` · `PPID` · `job` · `SIGTERM` · `SIGKILL` · `niceness` · `load average` · `unit` · `enable` · `journal` · `available memory`

### 📌 Chapter summary

A process has a PID and a parent. You watch it with `ps` and `top`, move it with jobs, and stop it politely before you force it. systemd runs services; `systemctl` separates “now” from “at boot”. `journalctl`, `/var/log`, and a clean `shutdown` are how you look and how you leave.

---

<a id="quick-revision-summary"></a>
# <span style="color:#6d28d9">🟪 Quick Revision Summary</span>

> 🟪 **All four chapters**
> Kernel and distribution are different. Bash finds programs and expands the line. Text tools do one job each. Processes and services are stopped only after you have identified them.

## Important definitions

- **Operating system:** manager of CPU, memory, files, hardware, and the user interface.
- **Kernel:** the core that talks to hardware. `uname -r`.
- **Distribution:** the packaged system. Ubuntu is Debian-family.
- **Process:** a running program, with a **PID** and a **PPID**.
- **Service:** a long-running background program under **systemd**.
- **Hard link:** a second name for the same inode. **Symbolic link:** a stored path.

## Core concepts

- One directory tree from `/`. No drive letters. `/etc` settings, `/home` users, `/var` changing data, `/usr` programs.
- Command line = command + options + arguments. PATH is searched left to right. The current directory is not searched.
- `>` replaces, `>>` appends, `|` passes stdout only. `sort` before `uniq`. Quote grep patterns and `find` patterns.
- `tar` archives. `z` / `j` / `J` compress. `zip` is for other operating systems.
- Signals: HUP 1, INT 2, KILL 9, TERM 15. Niceness −20…19, higher is kinder.
- `start`/`stop` now. `enable`/`disable` at boot. Logs before restart. `shutdown` from inside the guest.

## Key takeaways

- ✅ Lab image: Ubuntu **LTS Desktop** from **ubuntu.com**, in VirtualBox, snapshot **`week1-clean`**, prompt ending in **`$`**.
- ✅ `apt` on Ubuntu. Do not paste `yum` or `dnf` onto this machine.
- ✅ `rm` has no Trash. `kill -9` is the last resort. Powering off the VM window is not a clean shutdown.
- ✅ Read **available** memory, compare **load** with **`nproc`**, and separate the **kernel** (`uname -r`) from the **distribution** (`/etc/os-release`).

## Points students mix up

- ⚠️ Kernel vs distribution vs desktop.
- ⚠️ `-all` vs `--all`, and `rm *.txt` vs `rm * .txt`.
- ⚠️ grep’s `*` vs the shell’s `*`. `find` vs `locate` vs `grep`.
- ⚠️ Job number vs PID. `stop` vs `disable`. `free` vs `available`.
- ⚠️ Hard link vs symbolic link. nano (type at once) vs Vim (press `i` first).

## A short command map

| Need | Command |
|---|---|
| Who and where | `whoami`, `pwd`, `ls -lah` |
| Kernel and OS | `uname -r`, `cat /etc/os-release` |
| Help | `--help`, `man`, `help` for built-ins |
| Find a file / a line | `find`, `locate`, `grep` |
| Pack or share | `tar -czf`, `zip -r` |
| Processes | `ps aux`, `top`, `jobs`, `kill` |
| Services and logs | `systemctl status`, `journalctl -u` |
| Leave cleanly | `sudo shutdown` |

Each chapter has a **Practice commands** section. Type those examples in the Ubuntu guest and compare the result with the short note under each block.
