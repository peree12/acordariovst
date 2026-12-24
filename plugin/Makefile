NAME = Acordario
FILES_DSP = Plugin.cpp Assets.S
FILES_UI = UI.cpp MidiOut.cpp
UI_TYPE = webview
include ../dpf/Makefile.plugins.mk
ifeq ($(WINDOWS),true)
LINK_FLAGS += -lole32 -luuid -lshell32 -loleaut32 -lshlwapi -lversion
endif
all: vst3 $(if $(filter true,$(WINDOWS)),,jack)
$(BUILD_DIR)/Assets.S.o: Assets.S $(wildcard smp/*.raw)
	-@mkdir -p $(BUILD_DIR)
	$(CC) -c Assets.S -o $@
