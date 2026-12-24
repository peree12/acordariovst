NAME = AcordarioLigero
FILES_DSP = Plugin.cpp Assets.S
FILES_UI = UI.cpp MidiOut.cpp
include ../dpf/Makefile.plugins.mk
ifeq ($(WINDOWS),true)
LINK_FLAGS += -lole32 -luuid -lshell32
endif
all: vst3
$(BUILD_DIR)/Assets.S.o: Assets.S logo.png $(wildcard smp/*.raw)
	-@mkdir -p $(BUILD_DIR)
	$(CC) -c Assets.S -o $@
