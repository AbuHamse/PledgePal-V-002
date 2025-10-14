import { date } from "drizzle-orm/mysql-core";
import { pgTable,serial,text,timestamp, } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
        id:serial("id").primaryKey(),
        name:text("name").notNull(),
        userName:text("username").notNull(),
        nationality:text("nationality").notNull(),
        email:text("email").notNull().unique(),
        createdAt:timestamp("created_at").defaultNow(),
        updatedAt:timestamp("updated_at").defaultNow(),


        
})


/**
 * import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

 * 
 */